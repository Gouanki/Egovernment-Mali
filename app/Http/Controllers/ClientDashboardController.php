<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ClientDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Get user's applications with related data
        $applications = Application::where('applicant_user_id', $user->id)
            ->with(['service', 'service.serviceCategory', 'documents', 'history' => function($query) {
                $query->latest()->limit(5); // Get latest 5 history entries
            }])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function($application) {
                return [
                    'id' => $application->id,
                    'application_number' => $application->application_number,
                    'service' => [
                        'title' => $application->service->title,
                        'code' => $application->service->code,
                        'category' => $application->service->serviceCategory->name,
                    ],
                    'status' => $application->status,
                    'submitted_at' => $application->created_at->format('Y-m-d H:i:s'),
                    'updated_at' => $application->updated_at->format('Y-m-d H:i:s'),
                    'documents_count' => $application->documents->count(),
                    'latest_history' => $application->history->first() ? [
                        'action' => $application->history->first()->action,
                        'created_at' => $application->history->first()->created_at->format('Y-m-d H:i:s'),
                    ] : null,
                ];
            });

        // Get application statistics
        $stats = [
            'total_applications' => $applications->count(),
            'pending_applications' => $applications->where('status', 'pending')->count(),
            'in_review_applications' => $applications->where('status', 'in_review')->count(),
            'approved_applications' => $applications->where('status', 'approved')->count(),
            'completed_applications' => $applications->where('status', 'completed')->count(),
            'rejected_applications' => $applications->where('status', 'rejected')->count(),
        ];

        return Inertia::render('clients/Dashboard', [
            'applications' => $applications,
            'stats' => $stats,
        ]);
    }
}
