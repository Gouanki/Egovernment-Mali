<?php

namespace App\Http\Controllers;

use App\Models\Institution;
use App\Models\Location;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class InstitutionController extends Controller
{
    public function index()
    {
        $institutions = Institution::with(['location', 'users'])->paginate(10);
        $locations = Location::all();
        // return response()->json($institutions);

        return inertia('Admin/Institution', [
            'institutions' => $institutions,
            'locations' => $locations
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => ['required', Rule::in(['national', 'regional', 'local'])],
            'location_id' => 'nullable|exists:locations,id',
            'address' => 'nullable|string|max:500',
        ]);

        Institution::create($validated);

        return redirect()->back()->with('success', 'Institution created successfully');
    }

    public function show(Institution $institution)
    {
        $institution->load(['location', 'users']);

        return response()->json($institution);
    }

    public function update(Request $request, Institution $institution)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => ['required', Rule::in(['national', 'regional', 'local'])],
            'location_id' => 'nullable|exists:locations,id',
            'address' => 'nullable|string|max:500',
        ]);

        $institution->update($validated);

        return redirect()->back()->with('success', 'Institution updated successfully');
    }

    public function destroy(Institution $institution)
    {
        $institution->delete();

        return redirect()->back()->with('success', 'Institution deleted successfully');
    }
}
