<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BaseAdminController extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;

    /**
     * Share authenticated user data with Inertia
     */
    protected function shareAuthData(array $data = []): array
    {
        $user = Auth::user()->load('institution');
        $permissions = $this->getUserPermissions($user);

        return array_merge($data, [
            'auth' => [
                'user' => $user,
            ],
            'permissions' => $permissions,
        ]);
    }

    /**
     * Get user permissions based on role
     */
    protected function getUserPermissions($user): array
    {
        $permissions = [
            'can_manage_users' => false,
            'can_manage_institutions' => false,
            'can_manage_services' => false,
            'can_view_all_applications' => false,
            'can_assign_applications' => false,
            'can_process_applications' => false,
            'can_generate_reports' => false,
        ];

        if ($user->hasRole('admin')) {
            // Admins can do everything
            $permissions = array_fill_keys(array_keys($permissions), true);
        } elseif ($user->hasRole('manager')) {
            // Managers can do everything officers can do plus manage users in their institution
            $permissions['can_manage_users'] = true; // Can create employees
            $permissions['can_assign_applications'] = true;
            $permissions['can_process_applications'] = true;
            $permissions['can_view_all_applications'] = false; // Only their institution's apps
        } elseif ($user->hasRole('officer')) {
            // Officers can process and assign applications within their institution
            $permissions['can_assign_applications'] = true;
            $permissions['can_process_applications'] = true;
            $permissions['can_view_all_applications'] = false; // Only their institution's apps
        } elseif ($user->hasRole('agent')) {
            // Agents can process assigned applications
            $permissions['can_process_applications'] = true;
        }

        return $permissions;
    }

    /**
     * Render Inertia view with auth data
     */
    protected function renderAdminView(string $component, array $data = [])
    {
        return Inertia::render($component, $this->shareAuthData($data));
    }
}
