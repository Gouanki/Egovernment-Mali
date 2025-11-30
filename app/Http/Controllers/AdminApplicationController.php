<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Application_history;
use App\Models\Audit_log;
use App\Models\User;
use App\Models\Workflow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminApplicationController extends Controller
{
    public function __construct()
    {
        // Authorization checks will be handled in individual methods
    }

    public function index(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            abort(401, 'Unauthorized');
        }

        // Build query with filters
        $query = Application::with([
            'service',
            'service.serviceCategory',
            'applicant',
            'location',
            'institution',
            'assignedOfficer',
            'currentWorkflow'
        ]);

        // Apply filters
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('service_id')) {
            $query->where('service_id', $request->service_id);
        }

        if ($request->filled('institution_id')) {
            $query->where('institution_id', $request->institution_id);
        }

        if ($request->filled('assigned_to')) {
            if ($request->assigned_to === 'unassigned') {
                $query->whereNull('assigned_to_user_id');
            } else {
                $query->where('assigned_to_user_id', $request->assigned_to);
            }
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('application_number', 'like', "%{$search}%")
                  ->orWhereHas('applicant', function($q) use ($search) {
                      $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                  })
                  ->orWhereHas('service', function($q) use ($search) {
                      $q->where('title', 'like', "%{$search}%");
                  });
            });
        }

        // Role-based filtering
        if ($user->hasRole('officer') || $user->hasRole('manager')) {
            // Officers and managers can only see applications assigned to them or their institution
            $query->where(function($q) use ($user) {
                $q->where('assigned_to_user_id', $user->id)
                  ->orWhere('institution_id', $user->institution_id);
            });
        }

        // Sort applications
        $sortBy = $request->get('sort_by', 'created_at');
        $sortDirection = $request->get('sort_direction', 'desc');
        $query->orderBy($sortBy, $sortDirection);

        $applications = $query->paginate(20);

        // Get filter options - apply same role-based filtering as assignment
        $officersQuery = User::query();

        if ($user->hasRole('manager')) {
            // Managers can only see officers (lower-level role)
            $officersQuery->where('role', 'officer')
                         ->where('institution_id', $user->institution_id);
        } elseif ($user->hasRole('officer')) {
            // Officers can see other officers and managers/admins in their institution
            $officersQuery->whereIn('role', ['officer', 'manager', 'admin'])
                         ->where('institution_id', $user->institution_id);
        } else {
            // Admins can see all officers, managers, and admins
            $officersQuery->whereIn('role', ['officer', 'manager', 'admin']);
        }

        $officers = $officersQuery->select('id', 'name')->get();

        // Get statistics
        $stats = $this->getApplicationStats($user);

        return Inertia::render('Admin/Application', [
            'applications' => $applications,
            'filters' => $request->all(),
            'officers' => $officers,
            'stats' => $stats,
        ]);
    }

    public function show(Application $application)
    {
        $user = Auth::user();

        // Check permissions
        if (!$this->canAccessApplication($user, $application)) {
            abort(403, 'Unauthorized access to this application');
        }

        $application->load([
            'service',
            'service.serviceCategory',
            'applicant',
            'location',
            'institution',
            'assignedOfficer',
            'documents',
            'history' => function($query) {
                $query->with('user')->orderBy('created_at', 'desc');
            },
            'data.formField'
        ]);

        // Get available officers for assignment
        $officersQuery = User::query();

        if ($user->hasRole('manager')) {
            // Managers can only assign to officers (lower-level role)
            $officersQuery->where('role', 'officer')
                         ->where('institution_id', $user->institution_id);
        } elseif ($user->hasRole('officer')) {
            // Officers can assign to other officers and managers/admins in their institution
            $officersQuery->whereIn('role', ['officer', 'manager', 'admin'])
                         ->where('institution_id', $user->institution_id);
        } else {
            // Admins can assign to anyone
            $officersQuery->whereIn('role', ['officer', 'manager', 'admin']);
        }

        $officers = $officersQuery->select('id', 'name')->get();

        return Inertia::render('Admin/ApplicationDetail', [
            'application' => $application,
            'officers' => $officers,
        ]);
    }

    public function updateStatus(Request $request, Application $application)
    {
        $user = Auth::user();

        // Check permissions - must be assigned to the application to process it
        if (!$this->canProcessApplication($user, $application)) {
            return response()->json([
                'success' => false,
                'message' => 'You can only process applications assigned to you'
            ], 403);
        }

        $request->validate([
            'status' => 'required|in:pending,in_review,approved,rejected,completed',
            'notes' => 'nullable|string|max:1000',
        ]);

        DB::beginTransaction();

        try {
            $oldStatus = $application->status;
            $newStatus = $request->status;

            // Load current workflow with fresh data
            $application->load('currentWorkflow');
            $currentWorkflow = $application->currentWorkflow;

            // Validate workflow requirements
            if ($currentWorkflow) {
                // Check if user has required role for current workflow step
                if (!$user->hasRole($currentWorkflow->role_required) && !$user->hasRole('admin')) {
                    throw new \Exception("You don't have the required role ({$currentWorkflow->role_required}) to perform this action on this workflow step");
                }

                // Check if the action matches workflow requirements
                $allowedActions = $this->getAllowedActionsForWorkflow($currentWorkflow, $newStatus);
                if (!in_array($newStatus, $allowedActions)) {
                    throw new \Exception("Action '{$newStatus}' is not allowed for workflow step '{$currentWorkflow->name}'");
                }
            }

            // Handle workflow progression - DON'T update application status during workflow
            $nextWorkflow = null;
            $workflowCompleted = false;

            if ($currentWorkflow && in_array($newStatus, ['approved', 'completed'])) {
                // Check if this completes the current workflow step
                if ($this->isWorkflowStepCompleted($currentWorkflow, $newStatus)) {
                    // Move to next workflow step
                    $nextWorkflow = Workflow::where('service_id', $application->service_id)
                        ->where('step_order', '>', $currentWorkflow->step_order)
                        ->orderBy('step_order')
                        ->first();

                    if (!$nextWorkflow) {
                        // This was the final workflow step - NOW update application status
                        $workflowCompleted = true;
                        $updateData['status'] = $newStatus; // Only update status when workflow is complete
                        $updateData['completed_at'] = now();
                    }
                }
            } elseif ($newStatus === 'rejected') {
                // Rejection immediately completes the workflow and updates application status
                $workflowCompleted = true;
                $updateData['status'] = 'rejected';
                $updateData['completed_at'] = now();
            }

            // Update application - workflow fields only (unless workflow completed)
            $updateData = array_merge($updateData ?? [], [
                'processing_notes' => $request->notes,
            ]);

            if ($nextWorkflow) {
                // Move to next workflow step
                $updateData['current_workflow_id'] = $nextWorkflow->id;
                $updateData['step_started_at'] = now();
                $updateData['step_deadline_at'] = now()->addDays(7); // Default 7 days
            } elseif ($workflowCompleted) {
                // Final workflow step completed
                $updateData['current_workflow_id'] = null; // Clear current workflow
            }

            $application->update($updateData);

            // Create workflow history entry
            $workflowData = null;
            if ($currentWorkflow) {
                $workflowData = [
                    'workflow_id' => $currentWorkflow->id,
                    'workflow_name' => $currentWorkflow->name,
                    'step_order' => $currentWorkflow->step_order,
                    'role_required' => $currentWorkflow->role_required,
                    'action_required' => $currentWorkflow->action_required,
                ];
            }

            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'workflow_progression',
                'payload' => json_encode([
                    'old_status' => $oldStatus,
                    'new_status' => $newStatus,
                    'notes' => $request->notes,
                    'current_workflow' => $workflowData,
                    'next_workflow_id' => $nextWorkflow?->id,
                    'workflow_completed' => $workflowCompleted,
                ])
            ]);

            // Log audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'application_workflow_updated',
                'meta' => [
                    'application_id' => $application->id,
                    'application_number' => $application->application_number,
                    'old_status' => $oldStatus,
                    'new_status' => $newStatus,
                    'notes' => $request->notes,
                    'current_workflow_id' => $currentWorkflow?->id,
                    'next_workflow_id' => $nextWorkflow?->id,
                    'workflow_completed' => $workflowCompleted,
                ]
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Application status updated successfully',
                'application' => $application->fresh(['currentWorkflow'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to update application status: ' . $e->getMessage()
            ], 500);
        }
    }

    public function assign(Request $request, Application $application)
    {
        $user = Auth::user();

        // Check permissions
        if (!$this->canAccessApplication($user, $application)) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized access to this application'
            ], 403);
        }

        $request->validate([
            'assigned_to_user_id' => 'nullable|exists:users,id',
        ]);

        // If no user_id provided, assign to current user (for workflow start processing)
        $assignedToUserId = $request->assigned_to_user_id ?: $user->id;

        // Check if assigned user has proper role
        if ($assignedToUserId) {
            // Check if application is already assigned to the same user
            if ($application->assigned_to_user_id === (int) $assignedToUserId) {
                return response()->json([
                    'success' => false,
                    'message' => 'Application is already assigned to this user'
                ], 400);
            }

            $assignedUser = User::find($assignedToUserId);
            if (!$assignedUser->hasRole('officer') && !$assignedUser->hasRole('manager') && !$assignedUser->hasRole('admin')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Can only assign to officers, managers, or administrators'
                ], 400);
            }

            // Check reassignment permissions based on user role hierarchy
            if (!$this->canReassignApplication($user, $application, $assignedUser)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to reassign this application to the selected user'
                ], 403);
            }

            // Check if assigned user can handle the current workflow step
            $application->load('currentWorkflow');
            if ($application->currentWorkflow) {
                $currentWorkflow = $application->currentWorkflow;
                if (!$assignedUser->hasRole($currentWorkflow->role_required) && !$assignedUser->hasRole('admin')) {
                    return response()->json([
                        'success' => false,
                        'message' => "Assigned user doesn't have the required role ({$currentWorkflow->role_required}) for the current workflow step '{$currentWorkflow->name}'"
                    ], 400);
                }
            }
        }

        DB::beginTransaction();

        try {
            $oldAssignee = $application->assigned_to_user_id;

            $application->update([
                'assigned_to_user_id' => $assignedToUserId,
            ]);

            // Create history entry
            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'assigned',
                'payload' => json_encode([
                    'old_assignee' => $oldAssignee,
                    'new_assignee' => $assignedToUserId,
                ])
            ]);

            // Log audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'application_assigned',
                'meta' => [
                    'application_id' => $application->id,
                    'application_number' => $application->application_number,
                    'old_assignee' => $oldAssignee,
                    'new_assignee' => $assignedToUserId,
                ]
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Application assigned successfully',
                'application' => $application->fresh(['assignedOfficer'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to assign application: ' . $e->getMessage()
            ], 500);
        }
    }

    public function bulkAction(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'application_ids' => 'required|array|min:1',
            'application_ids.*' => 'exists:applications,id',
            'action' => 'required|in:assign,status_update',
            'assigned_to_user_id' => 'required_if:action,assign|nullable|exists:users,id',
            'status' => 'required_if:action,status_update|in:pending,in_review,approved,rejected,completed',
            'notes' => 'nullable|string|max:1000',
        ]);

        DB::beginTransaction();

        try {
            $applications = Application::whereIn('id', $request->application_ids)->get();

            // Check permissions for all applications
            foreach ($applications as $application) {
                if (!$this->canAccessApplication($user, $application)) {
                    throw new \Exception("Unauthorized access to application {$application->application_number}");
                }
            }

            // Additional validation for assignment
            if ($request->action === 'assign') {
                $assignedToUserId = $request->assigned_to_user_id ?: $user->id;
                $assignedUser = User::find($assignedToUserId);
                if (!$assignedUser) {
                    throw new \Exception('Assigned user not found');
                }

                // Check if assigned user has proper role
                if (!$assignedUser->hasRole('officer') && !$assignedUser->hasRole('manager') && !$assignedUser->hasRole('admin')) {
                    throw new \Exception('Can only assign to officers, managers, or administrators');
                }

                // Managers can only assign to lower-level roles (excluding their own role)
                if ($user->hasRole('manager')) {
                    if ($assignedUser->hasRole('manager') || $assignedUser->hasRole('admin') || $assignedUser->hasRole('super_admin')) {
                        throw new \Exception('Managers can only assign to officers and lower-level roles');
                    }
                }

                // Officers and managers can only assign within their institution
                if (($user->hasRole('officer') || $user->hasRole('manager')) && $assignedUser->institution_id !== $user->institution_id) {
                    throw new \Exception('Cannot assign to users from different institutions');
                }

                // Validate workflow compatibility for bulk assignment
                foreach ($applications as $application) {
                    // Check if application is already assigned to the same user
                    if ($application->assigned_to_user_id === $assignedToUserId) {
                        throw new \Exception("Application {$application->application_number} is already assigned to this user");
                    }

                    $application->load('currentWorkflow');
                    if ($application->currentWorkflow) {
                        $currentWorkflow = $application->currentWorkflow;
                        if (!$assignedUser->hasRole($currentWorkflow->role_required) && !$assignedUser->hasRole('admin')) {
                            throw new \Exception("Assigned user doesn't have the required role ({$currentWorkflow->role_required}) for application {$application->application_number} workflow step '{$currentWorkflow->name}'");
                        }
                    }
                }
            }

            $updatedCount = 0;

            foreach ($applications as $application) {
                if ($request->action === 'assign') {
                    $oldAssignee = $application->assigned_to_user_id;
                    $application->update(['assigned_to_user_id' => $assignedToUserId]);

                    // Create history entry for assignment
                    Application_history::create([
                        'application_id' => $application->id,
                        'user_id' => $user->id,
                        'action' => 'assigned',
                        'payload' => json_encode([
                            'old_assignee' => $oldAssignee,
                            'new_assignee' => $assignedToUserId,
                            'bulk_update' => true,
                        ])
                    ]);

                    $updatedCount++;
                } elseif ($request->action === 'status_update') {
                    $oldStatus = $application->status;
                    $newStatus = $request->status;

                    // Load current workflow for validation
                    $application->load('currentWorkflow');
                    $currentWorkflow = $application->currentWorkflow;

                    // Validate workflow requirements for bulk updates
                    if ($currentWorkflow) {
                        // Check if user has required role for current workflow step
                        if (!$user->hasRole($currentWorkflow->role_required) && !$user->hasRole('admin')) {
                            throw new \Exception("You don't have the required role ({$currentWorkflow->role_required}) for workflow step '{$currentWorkflow->name}'");
                        }

                        // Check if the action matches workflow requirements
                        $allowedActions = $this->getAllowedActionsForWorkflow($currentWorkflow, $newStatus);
                        if (!in_array($newStatus, $allowedActions)) {
                            throw new \Exception("Action '{$newStatus}' is not allowed for workflow step '{$currentWorkflow->name}'");
                        }
                    }

                    // Handle workflow progression for bulk updates
                    $nextWorkflow = null;
                    $workflowCompleted = false;

                    if ($currentWorkflow && in_array($newStatus, ['approved', 'completed'])) {
                        if ($this->isWorkflowStepCompleted($currentWorkflow, $newStatus)) {
                            $nextWorkflow = Workflow::where('service_id', $application->service_id)
                                ->where('step_order', '>', $currentWorkflow->step_order)
                                ->orderBy('step_order')
                                ->first();

                            if (!$nextWorkflow) {
                                $workflowCompleted = true;
                            }
                        }
                    }

                    // Update application with workflow data
                    $updateData = [
                        'status' => $newStatus,
                        'processing_notes' => $request->notes,
                    ];

                    if ($nextWorkflow) {
                        $updateData['current_workflow_id'] = $nextWorkflow->id;
                        $updateData['step_started_at'] = now();
                        $updateData['step_deadline_at'] = now()->addDays(7);
                    } elseif ($workflowCompleted) {
                        $updateData['current_workflow_id'] = null;
                    }

                    $application->update($updateData);

                    // Create workflow history entry for bulk updates
                    $workflowData = null;
                    if ($currentWorkflow) {
                        $workflowData = [
                            'workflow_id' => $currentWorkflow->id,
                            'workflow_name' => $currentWorkflow->name,
                            'step_order' => $currentWorkflow->step_order,
                            'role_required' => $currentWorkflow->role_required,
                            'action_required' => $currentWorkflow->action_required,
                        ];
                    }

                    Application_history::create([
                        'application_id' => $application->id,
                        'user_id' => $user->id,
                        'action' => 'status_changed',
                        'payload' => json_encode([
                            'old_status' => $oldStatus,
                            'new_status' => $newStatus,
                            'notes' => $request->notes,
                            'current_workflow' => $workflowData,
                            'next_workflow_id' => $nextWorkflow?->id,
                            'workflow_completed' => $workflowCompleted,
                            'bulk_update' => true,
                        ])
                    ]);

                    $updatedCount++;
                }
            }

            // Log bulk audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'bulk_application_update',
                'meta' => [
                    'application_ids' => $request->application_ids,
                    'action' => $request->action,
                    'assigned_to_user_id' => $assignedToUserId ?? $request->assigned_to_user_id,
                    'status' => $request->status,
                    'processing_notes' => $request->notes,
                    'updated_count' => $updatedCount,
                ]
            ]);

            DB::commit();

            // Load fresh data with relationships for the updated applications
            $updatedApplications = Application::with([
                'service', 'service.serviceCategory', 'applicant', 'location', 'institution', 'assignedOfficer', 'currentWorkflow'
            ])->whereIn('id', $request->application_ids)->get();

            $actionText = $request->action === 'assign' ? 'assigned' : 'updated';
            return response()->json([
                'success' => true,
                'message' => "Successfully {$actionText} {$updatedCount} application" . ($updatedCount > 1 ? 's' : ''),
                'updated_count' => $updatedCount,
                'applications' => $updatedApplications,
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Bulk update failed: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Handle workflow progress updates (doesn't change application status)
     */
    public function updateWorkflowProgress(Request $request, Application $application)
    {
        $user = Auth::user();

        // Check permissions - must be assigned to the application to process it
        if (!$this->canProcessApplication($user, $application)) {
            return response()->json([
                'success' => false,
                'message' => 'You can only process applications assigned to you'
            ], 403);
        }

        $request->validate([
            'action' => 'required|in:approve,reject',
            'notes' => 'nullable|string|max:1000',
        ]);

        DB::beginTransaction();

        try {
            $action = $request->action;

            // Load current workflow with fresh data
            $application->load('currentWorkflow');
            $currentWorkflow = $application->currentWorkflow;

            if (!$currentWorkflow) {
                throw new \Exception('No active workflow for this application');
            }

            // Validate workflow requirements
            if (!$user->hasRole($currentWorkflow->role_required) && !$user->hasRole('admin')) {
                throw new \Exception("You don't have the required role ({$currentWorkflow->role_required}) to perform this action on this workflow step");
            }

            // Check if the action matches workflow requirements
            $allowedActions = $this->getAllowedActionsForWorkflow($currentWorkflow, $action === 'approve' ? 'approved' : 'rejected');
            $targetStatus = $action === 'approve' ? 'approved' : 'rejected';

            if (!in_array($targetStatus, $allowedActions)) {
                throw new \Exception("Action '{$action}' is not allowed for workflow step '{$currentWorkflow->name}'");
            }

            // Handle workflow progression
            $nextWorkflow = null;
            $workflowCompleted = false;

            if (in_array($targetStatus, ['approved'])) {
                // Check if this completes the current workflow step
                if ($this->isWorkflowStepCompleted($currentWorkflow, $targetStatus)) {
                    // Move to next workflow step
                    $nextWorkflow = Workflow::where('service_id', $application->service_id)
                        ->where('step_order', '>', $currentWorkflow->step_order)
                        ->orderBy('step_order')
                        ->first();

                    if (!$nextWorkflow) {
                        // This was the final workflow step - NOW update application status
                        $workflowCompleted = true;
                    }
                }
            } elseif ($targetStatus === 'rejected') {
                // Rejection immediately completes the workflow
                $workflowCompleted = true;
            }

            // Update application - only workflow fields and final status
            $updateData = [
                'processing_notes' => $request->notes,
            ];

            if ($nextWorkflow) {
                // Move to next workflow step
                $updateData['current_workflow_id'] = $nextWorkflow->id;
                $updateData['step_started_at'] = now();
                $updateData['step_deadline_at'] = now()->addDays(7);
            } elseif ($workflowCompleted) {
                // Final workflow step completed - update application status
                $updateData['status'] = $targetStatus;
                $updateData['current_workflow_id'] = null; // Clear current workflow
                $updateData['completed_at'] = now();
            }

            $application->update($updateData);

            // Create workflow history entry
            $workflowData = null;
            if ($currentWorkflow) {
                $workflowData = [
                    'workflow_id' => $currentWorkflow->id,
                    'workflow_name' => $currentWorkflow->name,
                    'step_order' => $currentWorkflow->step_order,
                    'role_required' => $currentWorkflow->role_required,
                    'action_required' => $currentWorkflow->action_required,
                ];
            }

            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'workflow_progress',
                'payload' => json_encode([
                    'action' => $action,
                    'workflow_action' => $targetStatus,
                    'notes' => $request->notes,
                    'current_workflow' => $workflowData,
                    'next_workflow_id' => $nextWorkflow?->id,
                    'workflow_completed' => $workflowCompleted,
                ])
            ]);

            // Log audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'workflow_progress_updated',
                'meta' => [
                    'application_id' => $application->id,
                    'application_number' => $application->application_number,
                    'action' => $action,
                    'workflow_action' => $targetStatus,
                    'notes' => $request->notes,
                    'current_workflow_id' => $currentWorkflow?->id,
                    'next_workflow_id' => $nextWorkflow?->id,
                    'workflow_completed' => $workflowCompleted,
                ]
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => "Application {$action}d successfully",
                'application' => $application->fresh(['currentWorkflow'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to update workflow progress: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Assign workflow to application
     */
    public function assignWorkflow(Request $request, Application $application)
    {
        $user = Auth::user();

        // Check permissions
        if (!$this->canAccessApplication($user, $application)) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized access to this application'
            ], 403);
        }

        // Get the first workflow step for this service
        $firstWorkflow = $application->service->workflows()->orderBy('step_order')->first();

        if (!$firstWorkflow) {
            return response()->json([
                'success' => false,
                'message' => 'No workflow defined for this service'
            ], 400);
        }

        // Assign workflow to application
        $application->update([
            'current_workflow_id' => $firstWorkflow->id,
            'step_started_at' => now(),
            'step_deadline_at' => now()->addDays(7), // Default 7 days
        ]);

        // Create history entry
        Application_history::create([
            'application_id' => $application->id,
            'user_id' => $user->id,
            'action' => 'workflow_assigned',
            'payload' => json_encode([
                'workflow_id' => $firstWorkflow->id,
                'workflow_name' => $firstWorkflow->name,
                'step_order' => $firstWorkflow->step_order,
            ])
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Workflow assigned successfully',
            'workflow' => $firstWorkflow
        ]);
    }

    private function canAccessApplication(User $user, Application $application): bool
    {
        // Admins can access all applications
        if ($user->hasRole('admin')) {
            return true;
        }

        // Officers and managers can access applications from their institution
        if ($user->hasRole('officer') || $user->hasRole('manager')) {
            return $application->institution_id === $user->institution_id ||
                   $application->assigned_to_user_id === $user->id;
        }

        return false;
    }

    private function canProcessApplication(User $user, Application $application): bool
    {
        // Admins can process all applications
        if ($user->hasRole('admin')) {
            return true;
        }

        // Users can only process applications assigned to them
        return $application->assigned_to_user_id === $user->id;
    }

    private function canReassignApplication(User $user, Application $application, User $assignedUser): bool
    {
        // Admins can reassign to anyone
        if ($user->hasRole('admin')) {
            return true;
        }

        // Users can only reassign applications assigned to them
        if ($application->assigned_to_user_id !== $user->id) {
            return false;
        }

        // Allow reassignment to upper-level roles within the same institution
        if ($assignedUser->institution_id !== $user->institution_id) {
            return false;
        }

        // Define role hierarchy for escalation
        $roleHierarchy = [
            'officer' => 1,
            'manager' => 2,
            'admin' => 3,
        ];

        $currentUserLevel = $roleHierarchy[$user->role] ?? 0;
        $assignedUserLevel = $roleHierarchy[$assignedUser->role] ?? 0;

        // Allow reassignment to same level or higher level roles
        return $assignedUserLevel >= $currentUserLevel;
    }

    private function getApplicationStats(User $user): array
    {
        $query = Application::query();

        // Apply role-based filtering
        if ($user->hasRole('officer') || $user->hasRole('manager')) {
            $query->where(function($q) use ($user) {
                $q->where('assigned_to_user_id', $user->id)
                  ->orWhere('institution_id', $user->institution_id);
            });
        }

        return [
            'total' => (clone $query)->count(),
            'pending' => (clone $query)->where('status', 'pending')->count(),
            'in_review' => (clone $query)->where('status', 'in_review')->count(),
            'approved' => (clone $query)->where('status', 'approved')->count(),
            'rejected' => (clone $query)->where('status', 'rejected')->count(),
            'completed' => (clone $query)->where('status', 'completed')->count(),
            'cancelled' => (clone $query)->where('status', 'cancelled')->count(),
            'unassigned' => (clone $query)->whereNull('assigned_to_user_id')->count(),
            'overdue' => (clone $query)->whereNotNull('deadline_at')
                ->where('deadline_at', '<', now())
                ->whereNotIn('status', ['completed', 'cancelled'])
                ->count(),
        ];
    }

    /**
     * Get allowed actions for a workflow step based on the required action
     */
    private function getAllowedActionsForWorkflow(Workflow $workflow, string $requestedStatus): array
    {
        $allowedActions = [];

        switch ($workflow->action_required) {
            case 'approve':
                $allowedActions = ['approved', 'rejected'];
                break;
            case 'reject':
                $allowedActions = ['rejected'];
                break;
            case 'verify':
                $allowedActions = ['approved', 'rejected', 'in_review'];
                break;
            case 'review':
                $allowedActions = ['approved', 'rejected', 'in_review'];
                break;
            default:
                // If no specific action required, allow common actions
                $allowedActions = ['pending', 'in_review', 'approved', 'rejected', 'completed'];
        }

        return $allowedActions;
    }

    /**
     * Check if a workflow step is completed based on the status
     */
    private function isWorkflowStepCompleted(Workflow $workflow, string $status): bool
    {
        switch ($workflow->action_required) {
            case 'approve':
                return in_array($status, ['approved', 'rejected']);
            case 'reject':
                return $status === 'rejected';
            case 'verify':
                return in_array($status, ['approved', 'rejected']);
            case 'review':
                return in_array($status, ['approved', 'rejected']);
            default:
                return in_array($status, ['approved', 'completed']);
        }
    }

    /**
     * Manually reassign an application (admin override)
     */
    public function manualReassign(Request $request, Application $application)
    {
        $user = Auth::user();

        // Only admins can manually reassign
        if (!$user->hasRole('admin')) {
            return response()->json([
                'success' => false,
                'message' => 'Only administrators can manually reassign applications'
            ], 403);
        }

        $request->validate([
            'assigned_to_user_id' => 'required|exists:users,id',
            'reason' => 'required|string|max:500',
        ]);

        $assignedUser = User::findOrFail($request->assigned_to_user_id);

        // Check if assigned user is available and has proper role
        if (!$assignedUser->isAvailableForAssignment()) {
            return response()->json([
                'success' => false,
                'message' => 'Assigned user is not available for new assignments'
            ], 400);
        }

        DB::beginTransaction();

        try {
            $oldAssignee = $application->assigned_to_user_id;

            $application->update([
                'assigned_to_user_id' => $request->assigned_to_user_id,
                'status' => 'in_review' // Reset to in_review for new assignee
            ]);

            // Create history entry
            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'manual_reassigned',
                'payload' => json_encode([
                    'old_assignee' => $oldAssignee,
                    'new_assignee' => $request->assigned_to_user_id,
                    'reason' => $request->reason,
                    'override' => true,
                ])
            ]);

            // Log audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'application_manual_reassigned',
                'meta' => [
                    'application_id' => $application->id,
                    'application_number' => $application->application_number,
                    'old_assignee' => $oldAssignee,
                    'new_assignee' => $request->assigned_to_user_id,
                    'reason' => $request->reason,
                ]
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Application manually reassigned successfully',
                'application' => $application->fresh(['assignedOfficer'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to reassign application: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get workload information for all workers in an institution
     */
    public function getWorkloadStats(Request $request)
    {
        $user = Auth::user();

        $request->validate([
            'institution_id' => 'nullable|exists:institutions,id',
        ]);

        // Default to user's institution if not specified
        $institutionId = $request->institution_id ?: $user->institution_id;

        // Check permissions
        if (!$user->hasRole('admin') && $institutionId !== $user->institution_id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized access to institution workload data'
            ], 403);
        }

        $workers = User::where('institution_id', $institutionId)
            ->whereIn('role', ['agent', 'officer', 'manager', 'admin'])
            ->where('is_locked', false)
            ->whereNotNull('email_verified_at')
            ->with(['institution'])
            ->get();

        $workloadStats = $workers->map(function ($worker) {
            return [
                'id' => $worker->id,
                'name' => $worker->name,
                'role' => $worker->role,
                'workload_info' => $worker->getWorkloadInfo(),
                'is_available' => $worker->isAvailableForAssignment(),
            ];
        });

        return response()->json([
            'success' => true,
            'workload_stats' => $workloadStats,
            'institution_id' => $institutionId,
        ]);
    }

    /**
     * Bulk reassign applications for load balancing
     */
    public function bulkReassignForLoadBalancing(Request $request)
    {
        $user = Auth::user();

        // Only admins can perform bulk load balancing
        if (!$user->hasRole('admin')) {
            return response()->json([
                'success' => false,
                'message' => 'Only administrators can perform bulk load balancing'
            ], 403);
        }

        $request->validate([
            'institution_id' => 'required|exists:institutions,id',
            'max_workload_per_worker' => 'required|integer|min:1',
        ]);

        DB::beginTransaction();

        try {
            $institutionId = $request->institution_id;
            $maxWorkload = $request->max_workload_per_worker;

            // Get all applications in the institution that are assigned and in progress
            $applications = Application::where('institution_id', $institutionId)
                ->whereNotNull('assigned_to_user_id')
                ->whereIn('status', ['in_review', 'pending'])
                ->with(['assignedOfficer'])
                ->get();

            $reassignments = [];
            $workers = User::where('institution_id', $institutionId)
                ->whereIn('role', ['agent', 'officer', 'manager', 'admin'])
                ->where('is_locked', false)
                ->whereNotNull('email_verified_at')
                ->get()
                ->keyBy('id');

            foreach ($applications as $application) {
                $currentWorker = $application->assignedOfficer;

                // Skip if current worker is not overloaded or doesn't exist
                if (!$currentWorker || $currentWorker->getPendingApplicationsCount() <= $maxWorkload) {
                    continue;
                }

                // Find a less loaded worker
                $availableWorkers = $workers->filter(function ($worker) use ($application, $maxWorkload) {
                    return $worker->id !== $application->assigned_to_user_id &&
                           $worker->getPendingApplicationsCount() < $maxWorkload &&
                           $worker->isAvailableForAssignment();
                });

                if ($availableWorkers->isNotEmpty()) {
                    // Sort by workload (ascending) and pick the least loaded
                    $availableWorkers = $availableWorkers->sortBy(function ($worker) {
                        return $worker->getPendingApplicationsCount();
                    });

                    $newWorker = $availableWorkers->first();

                    // Reassign the application
                    $oldAssignee = $application->assigned_to_user_id;
                    $application->update(['assigned_to_user_id' => $newWorker->id]);

                    // Create history entry
                    Application_history::create([
                        'application_id' => $application->id,
                        'user_id' => $user->id,
                        'action' => 'load_balanced_reassigned',
                        'payload' => json_encode([
                            'old_assignee' => $oldAssignee,
                            'new_assignee' => $newWorker->id,
                            'reason' => 'load_balancing',
                            'max_workload' => $maxWorkload,
                        ])
                    ]);

                    $reassignments[] = [
                        'application_id' => $application->id,
                        'application_number' => $application->application_number,
                        'old_worker' => $currentWorker->name,
                        'new_worker' => $newWorker->name,
                    ];
                }
            }

            // Log audit trail
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'bulk_load_balancing_reassignment',
                'meta' => [
                    'institution_id' => $institutionId,
                    'max_workload_per_worker' => $maxWorkload,
                    'reassignments_count' => count($reassignments),
                    'reassignments' => $reassignments,
                ]
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => "Load balancing completed. Reassigned " . count($reassignments) . " applications.",
                'reassignments' => $reassignments,
                'total_reassigned' => count($reassignments),
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Load balancing failed: ' . $e->getMessage()
            ], 500);
        }
    }
}
