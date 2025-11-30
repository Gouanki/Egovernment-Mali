<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\Workflow;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WorkflowController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Get applications that are in workflow (including completed ones)
        $query = Application::with([
            'service',
            'service.serviceCategory',
            'applicant',
            'location',
            'institution',
            'assignedOfficer',
            'currentWorkflow',
            'documents'
        ])
        ->where(function($q) {
            $q->whereIn('status', ['pending', 'in_review', 'processing'])
              ->orWhere(function($q2) {
                  // Include completed applications that went through workflow
                  $q2->whereIn('status', ['completed', 'approved', 'rejected'])
                     ->whereNotNull('current_workflow_id'); // Only those that had workflow assigned
              });
        })
        ->orderBy('created_at', 'desc');

        // Role-based filtering: users can only see applications assigned to them (unless admin)
        if (!$user->hasRole('admin')) {
            $query->where('assigned_to_user_id', $user->id);
        }

        $applications = $query->get();

        // Get workflow statistics
        $stats = [
            'pending' => $applications->where('status', 'pending')->count(),
            'processing' => $applications->whereIn('status', ['in_review', 'processing'])->count(),
            'completed' => $applications->whereIn('status', ['completed', 'approved', 'rejected'])->count(),
            'completed_today' => Application::whereDate('updated_at', today())
                ->whereIn('status', ['completed', 'approved', 'rejected'])
                ->whereNotNull('current_workflow_id')
                ->count(),
            'approved_today' => Application::whereDate('updated_at', today())
                ->where('status', 'approved')
                ->whereNotNull('current_workflow_id')
                ->count(),
        ];

        // Get all workflows for reference
        $workflows = Workflow::with('service')->orderBy('service_id')->orderBy('step_order')->get();

        return inertia('Admin/Workflow', [
            'applications' => $applications,
            'stats' => $stats,
            'workflows' => $workflows,
        ]);
    }
}
