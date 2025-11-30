<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\User;
use App\Models\Service;
use App\Models\Institution;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminController extends BaseAdminController
{
    public function index()
    {
        $user = Auth::user();

        // Get role-specific dashboard data
        $dashboardData = $this->getRoleBasedDashboardData($user);

        return $this->renderAdminView('Admin/Dashboard', $dashboardData);
    }

    private function getRoleBasedDashboardData(User $user): array
    {
        $role = $user->role;

        switch ($role) {
            case 'admin':
            case 'super_admin':
                return $this->getAdminDashboardData($user);
            case 'manager':
                return $this->getManagerDashboardData($user);
            case 'officer':
                return $this->getOfficerDashboardData($user);
            case 'agent':
                return $this->getAgentDashboardData($user);
            default:
                // For any other roles, show limited dashboard
                return $this->getLimitedDashboardData($user);
        }
    }

    private function getAdminDashboardData(User $user): array
    {
        // Full system statistics
        $applicationStats = $this->getApplicationStats($user);
        $systemStats = $this->getSystemStats($user);

        // Recent applications across all institutions
        $recentApplications = Application::with([
            'service',
            'applicant',
            'assignedOfficer',
            'institution'
        ])
        ->orderBy('created_at', 'desc')
        ->limit(15)
        ->get();

        // System-wide charts
        $statusChart = Application::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->get()
            ->map(function ($item) {
                return [
                    'status' => $item->status,
                    'count' => $item->count,
                    'label' => ucfirst(str_replace('_', ' ', $item->status))
                ];
            });

        $applicationsOverTime = Application::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
        ->where('created_at', '>=', now()->subDays(30))
        ->groupBy('date')
        ->orderBy('date')
        ->get();

        // Officer workload across all institutions
        $officerWorkload = User::whereIn('role', ['officer', 'admin'])
            ->withCount(['assignedApplications' => function ($query) {
                $query->whereIn('status', ['pending', 'in_review']);
            }])
            ->orderBy('assigned_applications_count', 'desc')
            ->limit(10)
            ->get();

        // Institution performance
        $institutionStats = Institution::withCount(['applications' => function ($query) {
            $query->where('created_at', '>=', now()->subMonth());
        }])
        ->orderBy('applications_count', 'desc')
        ->get();

        return [
            'applicationStats' => $applicationStats,
            'recentApplications' => $recentApplications,
            'systemStats' => $systemStats,
            'statusChart' => $statusChart,
            'applicationsOverTime' => $applicationsOverTime,
            'officerWorkload' => $officerWorkload,
            'institutionStats' => $institutionStats,
            'userRole' => 'admin',
            'permissions' => [
                'can_manage_users' => true,
                'can_manage_institutions' => true,
                'can_manage_services' => true,
                'can_view_all_applications' => true,
                'can_assign_applications' => true,
                'can_process_applications' => true,
                'can_generate_reports' => true,
            ]
        ];
    }

    private function getOfficerDashboardData(User $user): array
    {
        // Institution-specific statistics
        $applicationStats = $this->getApplicationStats($user);

        // Applications from officer's institution or assigned to them
        $recentApplications = Application::with([
            'service',
            'applicant',
            'assignedOfficer'
        ])
        ->where(function($q) use ($user) {
            $q->where('assigned_to_user_id', $user->id)
              ->orWhere('institution_id', $user->institution_id);
        })
        ->orderBy('created_at', 'desc')
        ->limit(10)
        ->get();

        // Institution-specific stats
        $institutionStats = [
            'my_institution' => $user->institution,
            'total_applications' => Application::where('institution_id', $user->institution_id)->count(),
            'pending_applications' => Application::where('institution_id', $user->institution_id)
                ->where('status', 'pending')->count(),
            'my_assigned_applications' => $user->assignedApplications()->count(),
            'my_pending_applications' => $user->assignedApplications()
                ->whereIn('status', ['pending', 'in_review'])->count(),
        ];

        // Workload chart for officer's institution
        $officerWorkload = User::where('institution_id', $user->institution_id)
            ->whereIn('role', ['officer', 'admin'])
            ->withCount(['assignedApplications' => function ($query) {
                $query->whereIn('status', ['pending', 'in_review']);
            }])
            ->orderBy('assigned_applications_count', 'desc')
            ->get();

        return [
            'applicationStats' => $applicationStats,
            'recentApplications' => $recentApplications,
            'institutionStats' => $institutionStats,
            'officerWorkload' => $officerWorkload,
            'userRole' => 'officer',
            'permissions' => [
                'can_manage_users' => false,
                'can_manage_institutions' => false,
                'can_manage_services' => false,
                'can_view_all_applications' => false,
                'can_assign_applications' => true,
                'can_process_applications' => true,
                'can_generate_reports' => false,
            ]
        ];
    }

    private function getManagerDashboardData(User $user): array
    {
        // Institution-specific statistics with user management focus
        $applicationStats = $this->getApplicationStats($user);

        // Applications from manager's institution or assigned to them
        $recentApplications = Application::with([
            'service',
            'applicant',
            'assignedOfficer'
        ])
        ->where(function($q) use ($user) {
            $q->where('assigned_to_user_id', $user->id)
              ->orWhere('institution_id', $user->institution_id);
        })
        ->orderBy('created_at', 'desc')
        ->limit(15)
        ->get();

        // Institution-specific comprehensive stats
        $institutionStats = [
            'my_institution' => $user->institution,
            'total_users' => User::where('institution_id', $user->institution_id)->count(),
            'total_applications' => Application::where('institution_id', $user->institution_id)->count(),
            'pending_applications' => Application::where('institution_id', $user->institution_id)
                ->where('status', 'pending')->count(),
            'my_assigned_applications' => $user->assignedApplications()->count(),
            'my_pending_applications' => $user->assignedApplications()
                ->whereIn('status', ['pending', 'in_review'])->count(),
            'officers_count' => User::where('institution_id', $user->institution_id)
                ->whereIn('role', ['officer', 'manager'])->count(),
            'agents_count' => User::where('institution_id', $user->institution_id)
                ->where('role', 'agent')->count(),
            'citizens_count' => User::where('institution_id', $user->institution_id)
                ->where('role', 'citizen')->count(),
        ];

        // Workload chart for manager's institution
        $officerWorkload = User::where('institution_id', $user->institution_id)
            ->whereIn('role', ['officer', 'manager', 'admin'])
            ->withCount(['assignedApplications' => function ($query) {
                $query->whereIn('status', ['pending', 'in_review']);
            }])
            ->orderBy('assigned_applications_count', 'desc')
            ->get();

        // Recent user activity in the institution
        $recentUsers = User::where('institution_id', $user->institution_id)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return [
            'applicationStats' => $applicationStats,
            'recentApplications' => $recentApplications,
            'institutionStats' => $institutionStats,
            'officerWorkload' => $officerWorkload,
            'recentUsers' => $recentUsers,
            'userRole' => 'manager',
            'permissions' => [
                'can_manage_users' => true,
                'can_manage_institutions' => false,
                'can_manage_services' => false,
                'can_view_all_applications' => false,
                'can_assign_applications' => true,
                'can_process_applications' => true,
                'can_generate_reports' => true,
            ]
        ];
    }

    private function getAgentDashboardData(User $user): array
    {
        // Limited statistics for agents
        $myApplications = $user->assignedApplications()
            ->with(['service', 'applicant'])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        $stats = [
            'assigned_applications' => $user->assignedApplications()->count(),
            'completed_today' => $user->assignedApplications()
                ->where('updated_at', '>=', now()->startOfDay())
                ->where('status', 'completed')->count(),
            'pending_review' => $user->assignedApplications()
                ->where('status', 'in_review')->count(),
        ];

        return [
            'recentApplications' => $myApplications,
            'agentStats' => $stats,
            'userRole' => 'agent',
            'permissions' => [
                'can_manage_users' => false,
                'can_manage_institutions' => false,
                'can_manage_services' => false,
                'can_view_all_applications' => false,
                'can_assign_applications' => false,
                'can_process_applications' => true,
                'can_generate_reports' => false,
            ]
        ];
    }

    private function getLimitedDashboardData(User $user): array
    {
        // Very limited dashboard for other roles
        return [
            'userRole' => $user->role,
            'permissions' => [
                'can_manage_users' => false,
                'can_manage_institutions' => false,
                'can_manage_services' => false,
                'can_view_all_applications' => false,
                'can_assign_applications' => false,
                'can_process_applications' => false,
                'can_generate_reports' => false,
            ]
        ];
    }

    private function getApplicationStats(User $user)
    {
        $query = Application::query();

        // Apply institution filtering for officers and managers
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
            'this_month' => (clone $query)->whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'last_month' => (clone $query)->whereMonth('created_at', now()->subMonth()->month)
                ->whereYear('created_at', now()->subMonth()->year)
                ->count(),
        ];
    }

    private function getSystemStats(User $user)
    {
        // For officers and managers, show only institution-related stats
        if ($user->hasRole('officer') || $user->hasRole('manager')) {
            return [
                'total_users' => User::where('institution_id', $user->institution_id)->count(),
                'total_applications' => Application::where('institution_id', $user->institution_id)->count(),
                'total_services' => Service::where('institution_id', $user->institution_id)->count(),
                'total_institutions' => 1, // Only their institution
                'active_officers' => User::where('institution_id', $user->institution_id)
                    ->whereIn('role', ['officer', 'manager', 'admin'])
                    ->count(),
            ];
        }

        // For admins, show all stats
        return [
            'total_users' => User::count(),
            'total_applications' => Application::count(),
            'total_services' => Service::count(),
            'total_institutions' => Institution::count(),
            'active_officers' => User::whereIn('role', ['officer', 'admin'])->count(),
        ];
    }
}
