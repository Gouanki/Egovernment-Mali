<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CitizenController extends BaseAdminController
{
    public function index()
    {
        $user = Auth::user();

        // Only show citizens
        $query = User::with(['institution'])
            ->where('role', 'citizen');

        // Managers can only see citizens from their institution (if applicable)
        // Citizens typically don't have institutions, but keeping the logic for consistency
        if ($user->hasRole('manager')) {
            $query->where(function($q) use ($user) {
                $q->whereNull('institution_id')
                  ->orWhere('institution_id', $user->institution_id);
            });
        }

        $users = $query->paginate(10);

        return $this->renderAdminView('Admin/Citizen', [
            'users' => $users,
        ]);
    }

    public function show(User $user)
    {
        // Ensure the user is a citizen
        if (!$user->hasRole('citizen')) {
            abort(404, 'Citizen not found');
        }

        $user->load(['institution']);

        return response()->json($user);
    }

    public function destroy(User $user)
    {
        // Ensure the user is a citizen
        if (!$user->hasRole('citizen')) {
            abort(404, 'Citizen not found');
        }

        $user->delete();

        return redirect()->back()->with('success', 'Citizen account deleted successfully');
    }
}
