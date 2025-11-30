<?php

namespace App\Http\Controllers;

use App\Models\Service_category;
use Illuminate\Http\Request;

class ServiceCategoryController extends Controller
{
    public function index()
    {
        $serviceCategories = Service_category::withCount('services')->get();

        return inertia('Admin/ServiceCategory', [
            'serviceCategories' => $serviceCategories
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:service_categories,name',
            'description' => 'nullable|string',
        ]);

        $category = Service_category::create($validated);

        return redirect()->back()->with('success', 'Service category created successfully');
    }

    public function update(Request $request, Service_category $serviceCategory)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:service_categories,name,' . $serviceCategory->id,
            'description' => 'nullable|string',
        ]);

        $serviceCategory->update($validated);

        return redirect()->back()->with('success', 'Service category updated successfully');
    }

    public function destroy(Service_category $serviceCategory)
    {
        // Check if category has services
        if ($serviceCategory->services()->count() > 0) {
            return redirect()->back()->with('error', 'Cannot delete category with existing services');
        }

        $serviceCategory->delete();

        return redirect()->back()->with('success', 'Service category deleted successfully');
    }
}
