<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Institution;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class EmployeeController extends BaseAdminController
{
    public function index()
    {
        $user = Auth::user();

        // Only show government employees (officers, managers, admins, agents)
        $query = User::with(['institution'])
            ->whereIn('role', ['agent', 'officer', 'manager', 'admin', 'super_admin']);

        // Managers can only see users from their institution
        if ($user->hasRole('manager')) {
            $query->where('institution_id', $user->institution_id);
        }

        $users = $query->paginate(10);

        // Managers can only see their own institution
        if ($user->hasRole('manager')) {
            $institutions = Institution::where('id', $user->institution_id)->get();
        } else {
            $institutions = Institution::all();
        }

        return $this->renderAdminView('Admin/Employee', [
            'users' => $users,
            'institutions' => $institutions,
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();

        $rules = [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'nullable|string|max:20',
            'role' => ['required', Rule::in(['agent', 'officer', 'manager', 'admin', 'super_admin'])],
            'password' => 'required|string|min:8',
            'institution_id' => 'required|exists:institutions,id',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|in:male,female,other',
            'national_id' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
        ];

        // Managers can only create users for their institution
        if ($user->hasRole('manager')) {
            $rules['institution_id'] = 'required|exists:institutions,id|in:' . $user->institution_id;
            // Force the institution_id to be the manager's institution
            $request->merge(['institution_id' => $user->institution_id]);
        }

        $validated = $request->validate($rules);

        $validated['password'] = Hash::make($validated['password']);

        User::create($validated);

        return redirect()->back()->with('success', 'Employee created successfully');
    }

    public function show(User $user)
    {
        // Ensure the user is an employee
        if ($user->hasRole('citizen')) {
            abort(404, 'Employee not found');
        }

        $user->load(['institution']);

        return response()->json($user);
    }

    public function update(Request $request, User $user)
    {
        $currentUser = Auth::user();

        // Ensure the user is an employee
        if ($user->hasRole('citizen')) {
            abort(404, 'Employee not found');
        }

        // Managers can only edit users from their institution
        if ($currentUser->hasRole('manager') && $user->institution_id !== $currentUser->institution_id) {
            abort(403, 'You can only manage employees from your institution');
        }

        $rules = [
            'name' => 'required|string|max:255',
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'phone' => 'nullable|string|max:20',
            'role' => ['required', Rule::in(['agent', 'officer', 'manager', 'admin', 'super_admin'])],
            'institution_id' => 'required|exists:institutions,id',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|in:male,female,other',
            'national_id' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'password' => 'nullable|string|min:8',
        ];

        // Managers can only assign users to their institution
        if ($currentUser->hasRole('manager')) {
            $rules['institution_id'] = 'required|exists:institutions,id|in:' . $currentUser->institution_id;
            // Force the institution_id to be the manager's institution
            $request->merge(['institution_id' => $currentUser->institution_id]);
        }

        $validated = $request->validate($rules);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return redirect()->back()->with('success', 'Employee updated successfully');
    }

    public function destroy(User $user)
    {
        $currentUser = Auth::user();

        // Ensure the user is an employee
        if ($user->hasRole('citizen')) {
            abort(404, 'Employee not found');
        }

        // Managers can only delete users from their institution
        if ($currentUser->hasRole('manager') && $user->institution_id !== $currentUser->institution_id) {
            abort(403, 'You can only manage employees from your institution');
        }

        $user->delete();

        return redirect()->back()->with('success', 'Employee deleted successfully');
    }

    /**
     * Unlock a government employee's account
     */
    public function unlockAccount(User $user)
    {
        $currentUser = Auth::user();

        // Ensure the user is an employee
        if ($user->hasRole('citizen')) {
            abort(404, 'Employee not found');
        }

        // Only admins can unlock accounts
        if (!$currentUser->isAdmin()) {
            abort(403, 'Only administrators can unlock accounts');
        }

        $user->update([
            'is_locked' => false,
            'failed_login_attempts' => 0
        ]);

        return redirect()->back()->with('success', 'Account unlocked successfully');
    }
}
