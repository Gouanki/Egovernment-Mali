<?php

namespace App\Http\Controllers;

use App\Models\Location;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class LocationController extends Controller
{
    public function index()
    {
        $locations = Location::with(['parent', 'children'])->paginate(10);
        $allLocations = Location::all();

        return inertia('Admin/Location', [
            'locations' => $locations,
            'allLocations' => $allLocations
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => ['required', Rule::in(['region', 'cercle', 'commune', 'quartier'])],
            'parent_id' => 'nullable|exists:locations,id',
        ]);

        // Validate parent-child relationship
        if ($validated['parent_id']) {
            $parent = Location::find($validated['parent_id']);
            if ($parent) {
                $typeHierarchy = ['region' => 1, 'cercle' => 2, 'commune' => 3, 'quartier' => 4];
                $parentLevel = $typeHierarchy[$parent->type] ?? 0;
                $childLevel = $typeHierarchy[$validated['type']] ?? 0;

                if ($childLevel <= $parentLevel) {
                    return back()->withErrors(['type' => 'Invalid location hierarchy. Child location type must be lower level than parent.']);
                }
            }
        }

        Location::create($validated);

        return redirect()->back()->with('success', 'Location created successfully');
    }

    public function show(Location $location)
    {
        $location->load(['parent', 'children', 'services', 'institutions']);

        return response()->json($location);
    }

    public function update(Request $request, Location $location)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => ['required', Rule::in(['region', 'cercle', 'commune', 'quartier'])],
            'parent_id' => 'nullable|exists:locations,id',
        ]);

        // Validate parent-child relationship
        if ($validated['parent_id']) {
            $parent = Location::find($validated['parent_id']);
            if ($parent) {
                $typeHierarchy = ['region' => 1, 'cercle' => 2, 'commune' => 3, 'quartier' => 4];
                $parentLevel = $typeHierarchy[$parent->type] ?? 0;
                $childLevel = $typeHierarchy[$validated['type']] ?? 0;

                if ($childLevel <= $parentLevel) {
                    return back()->withErrors(['type' => 'Invalid location hierarchy. Child location type must be lower level than parent.']);
                }
            }
        }

        $location->update($validated);

        return redirect()->back()->with('success', 'Location updated successfully');
    }

    public function destroy(Location $location)
    {
        // Check if location has children
        if ($location->children()->count() > 0) {
            return redirect()->back()->withErrors(['error' => 'Cannot delete location with child locations.']);
        }

        // Check if location has services
        if ($location->services()->count() > 0) {
            return redirect()->back()->withErrors(['error' => 'Cannot delete location with associated services.']);
        }

        // Check if location has institutions
        if ($location->institutions()->count() > 0) {
            return redirect()->back()->withErrors(['error' => 'Cannot delete location with associated institutions.']);
        }

        $location->delete();

        return redirect()->back()->with('success', 'Location deleted successfully');
    }
}
