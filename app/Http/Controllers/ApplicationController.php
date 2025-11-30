<?php

namespace App\Http\Controllers;

use App\Jobs\ProcessApplicationAssignment;
use App\Models\Application;
use App\Models\Application_data;
use App\Models\Application_document;
use App\Models\Application_history;
use App\Models\Audit_log;
use App\Models\Service;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ApplicationController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'service_id' => 'required|exists:services,id',
            'form_data' => 'required|string|json',
            'documents' => 'nullable|array',
            'documents.*' => 'file|max:10240', // 10MB max
        ]);

        DB::beginTransaction();

        try {
            $service = Service::findOrFail($request->service_id);
            $user = Auth::user();

            // Generate unique application number
            $applicationNumber = $this->generateApplicationNumber($service);

            // Get the first workflow step for this service
            $firstWorkflow = $service->workflows()->orderBy('step_order')->first();

            // Create application
            $application = Application::create([
                'application_number' => $applicationNumber,
                'service_id' => $service->id,
                'applicant_user_id' => $user->id,
                'location_id' => $request->location_id,
                'institution_id' => $service->institution_id,
                'current_workflow_id' => $firstWorkflow?->id,
                'step_started_at' => now(),
                'step_deadline_at' => $firstWorkflow ? now()->addDays(7) : null, // Default 7 days
                'status' => 'pending',
            ]);

            // Save form data
            $formData = json_decode($request->form_data, true);
            foreach ($formData as $fieldId => $value) {
                if ($value !== null && $value !== '') {
                    Application_data::create([
                        'application_id' => $application->id,
                        'form_field_id' => $fieldId,
                        'value' => $value,
                    ]);
                }
            }

            // Handle document uploads
            if ($request->hasFile('documents')) {
                foreach ($request->file('documents') as $fieldId => $file) {
                    if ($file && $file->isValid()) {
                        $fileName = Str::uuid() . '.' . $file->getClientOriginalExtension();
                        $path = $file->storeAs('application_documents', $fileName, 'public');

                        Application_document::create([
                            'application_id' => $application->id,
                            'form_field_id' => $fieldId,
                            'file_path' => $path,
                            'description' => $file->getClientOriginalName(),
                            'uploaded_by' => $user->id,
                        ]);
                    }
                }
            }

            // Create initial history entry
            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'submitted',
                'payload' => json_encode(['status' => 'pending']),
            ]);

            DB::commit();

            // Dispatch assignment job asynchronously
            ProcessApplicationAssignment::dispatch($application->id);

            return response()->json([
                'success' => true,
                'message' => 'Application submitted successfully',
                'application' => [
                    'id' => $application->id,
                    'application_number' => $application->application_number,
                    'status' => $application->status,
                ]
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to submit application: ' . $e->getMessage()
            ], 500);
        }
    }

    public function detail(Application $application)
    {
        // Ensure user can only view their own applications
        if ($application->applicant_user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $application->load([
            'service' => function($query) {
                $query->with('institution');
            },
            'service.serviceCategory',
            'service.institution',
            'applicant',
            'location',
            'institution',
            'documents' => function($query) {
                $query->with('uploader')->orderBy('created_at', 'desc');
            },
            'history' => function($query) {
                $query->with('user')->orderBy('created_at', 'desc');
            },
            'data' => function($query) {
                $query->with('formField');
            }
        ]);

        return Inertia::render('clients/ApplicationDetail', [
            'application' => $application
        ]);
    }

    public function show(Application $application)
    {
        // Ensure user can only view their own applications
        if ($application->applicant_user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        $application->load([
            'service' => function($query) {
                $query->with(['serviceCategory', 'institution', 'formFields']);
            },
            'applicant',
            'location',
            'institution',
            'documents' => function($query) {
                $query->with('uploader')->orderBy('created_at', 'desc');
            },
            'history' => function($query) {
                $query->with('user')->orderBy('created_at', 'desc');
            },
            'data' => function($query) {
                $query->with('formField');
            }
        ]);

        // Convert to array for modification and enhance with field labels
        $applicationArray = $application->toArray();

        // Enhance form data with field labels if relationship failed to load
        if (isset($applicationArray['data']) && is_array($applicationArray['data'])) {
            $formFields = $application->service->formFields ?? collect();
            $fieldMap = $formFields->keyBy('id')->toArray();

            foreach ($applicationArray['data'] as &$dataItem) {
                if (!isset($dataItem['form_field']) || !$dataItem['form_field']) {
                    if (isset($fieldMap[$dataItem['form_field_id']])) {
                        $dataItem['form_field'] = [
                            'id' => $fieldMap[$dataItem['form_field_id']]['id'],
                            'label' => $fieldMap[$dataItem['form_field_id']]['label'],
                            'type' => $fieldMap[$dataItem['form_field_id']]['type'],
                        ];
                    }
                }
            }
        }

        return response()->json([
            'success' => true,
            'application' => $applicationArray
        ]);
    }

    public function cancel(Application $application)
    {
        // Ensure user can only cancel their own applications
        if ($application->applicant_user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        // Check if application is in pending status
        if ($application->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Only pending applications can be cancelled'
            ], 400);
        }

        DB::beginTransaction();

        try {
            $user = Auth::user();

            // Save to audit log before deletion
            Audit_log::create([
                'user_id' => $user->id,
                'action' => 'user_cancelled_application',
                'meta' => [
                    'application_id' => $application->id,
                    'application_number' => $application->application_number,
                    'service_id' => $application->service_id,
                    'reason' => 'user_cancellation',
                    'cancelled_at' => now()->toISOString(),
                ]
            ]);

            // Soft delete the application
            $application->delete();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Application cancelled successfully'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to cancel application: ' . $e->getMessage()
            ], 500);
        }
    }

    public function edit(Application $application)
    {
        // Ensure user can only edit their own applications
        if ($application->applicant_user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        // Only allow editing pending applications
        if ($application->status !== 'pending') {
            abort(403, 'Only pending applications can be edited');
        }

        $application->load([
            'service' => function($query) {
                $query->with(['serviceCategory', 'institution', 'formFields']);
            },
            'applicant',
            'location',
            'institution',
            'documents',
            'data.formField'
        ]);

        return Inertia::render('clients/ApplicationEdit', [
            'application' => $application
        ]);
    }

    public function update(Request $request, Application $application)
    {
        // Ensure user can only update their own applications
        if ($application->applicant_user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 403);
        }

        // Only allow updating pending applications
        if ($application->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Only pending applications can be updated'
            ], 403);
        }

        $request->validate([
            'form_data' => 'required|string|json',
            'documents' => 'nullable|array',
            'documents.*' => 'file|max:10240', // 10MB max
        ]);

        DB::beginTransaction();

        try {
            $user = Auth::user();

            // Update form data
            $formData = json_decode($request->form_data, true);

            // Delete existing form data
            Application_data::where('application_id', $application->id)->delete();

            // Save updated form data
            foreach ($formData as $fieldId => $value) {
                if ($value !== null && $value !== '') {
                    Application_data::create([
                        'application_id' => $application->id,
                        'form_field_id' => $fieldId,
                        'value' => $value,
                    ]);
                }
            }

            // Handle document uploads (optional - only if new documents are provided)
            if ($request->hasFile('documents')) {
                foreach ($request->file('documents') as $fieldId => $file) {
                    if ($file && $file->isValid()) {
                        // Check if there's an existing document for this field and delete it
                        $existingDocument = Application_document::where('application_id', $application->id)
                            ->where('form_field_id', $fieldId)
                            ->first();

                        if ($existingDocument) {
                            // Delete the old file from storage
                            if (Storage::disk('public')->exists($existingDocument->file_path)) {
                                Storage::disk('public')->delete($existingDocument->file_path);
                            }
                            // Delete the old database record
                            $existingDocument->delete();
                        }

                        // Upload the new file
                        $fileName = Str::uuid() . '.' . $file->getClientOriginalExtension();
                        $path = $file->storeAs('application_documents', $fileName, 'public');

                        Application_document::create([
                            'application_id' => $application->id,
                            'form_field_id' => $fieldId, // Add this field to track which field the document belongs to
                            'file_path' => $path,
                            'description' => $file->getClientOriginalName(),
                            'uploaded_by' => $user->id,
                        ]);
                    }
                }
            }

            // Create history entry for the update
            Application_history::create([
                'application_id' => $application->id,
                'user_id' => $user->id,
                'action' => 'updated',
                'payload' => json_encode(['updated_at' => now()->toISOString()]),
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Application updated successfully'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to update application: ' . $e->getMessage()
            ], 500);
        }
    }

    public function downloadDocument(Application $application, Application_document $document)
    {
        $user = Auth::user();

        // Allow access if user is the applicant OR the application is assigned to them
        $canAccess = $application->applicant_user_id === $user->id ||
                    $application->assigned_to_user_id === $user->id ||
                    $user->hasRole('admin');

        if (!$canAccess) {
            abort(403, 'Unauthorized');
        }

        // Ensure the document belongs to the application
        if ($document->application_id !== $application->id) {
            abort(404, 'Document not found');
        }

        // Check if file exists
        $filePath = storage_path('app/public/' . $document->file_path);
        if (!file_exists($filePath)) {
            abort(404, 'File not found');
        }

        // For viewing (inline), use different headers
        $headers = [];
        $fileExtension = strtolower(pathinfo($document->file_path, PATHINFO_EXTENSION));

        // Set appropriate content type for inline viewing
        if (in_array($fileExtension, ['pdf', 'jpg', 'jpeg', 'png', 'gif'])) {
            $headers['Content-Type'] = $this->getMimeType($fileExtension);
            $headers['Content-Disposition'] = 'inline; filename="' . $document->description . '"';
        } else {
            // For other files, force download
            $headers['Content-Disposition'] = 'attachment; filename="' . $document->description . '"';
        }

        return response()->file($filePath, $headers);
    }

    private function getMimeType(string $extension): string
    {
        $mimeTypes = [
            'pdf' => 'application/pdf',
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
        ];

        return $mimeTypes[$extension] ?? 'application/octet-stream';
    }

    private function generateApplicationNumber(Service $service): string
    {
        $prefix = strtoupper(substr($service->code, 0, 3));
        $timestamp = now()->format('ymd');
        $random = strtoupper(Str::random(4));

        return $prefix . '-' . $timestamp . '-' . $random;
    }
}
