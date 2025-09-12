<?php

namespace App\Http\Controllers;

use App\Models\Service_category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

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
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $validated;

        // Handle photo upload
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('service-categories', 'public');
            $data['photo'] = $photoPath;
        }

        $category = Service_category::create($data);

        return redirect()->back()->with('success', 'Service category created successfully');
    }

    public function update(Request $request, Service_category $serviceCategory)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:service_categories,name,' . $serviceCategory->id,
            'description' => 'nullable|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $validated;

        // Handle photo upload
        if ($request->hasFile('photo')) {
            // Delete old photo if exists
            if ($serviceCategory->photo && Storage::disk('public')->exists($serviceCategory->photo)) {
                Storage::disk('public')->delete($serviceCategory->photo);
            }

            $photoPath = $request->file('photo')->store('service-categories', 'public');
            $data['photo'] = $photoPath;
        }

        $serviceCategory->update($data);

        return redirect()->back()->with('success', 'Service category updated successfully');
    }

    public function destroy(Service_category $serviceCategory)
    {
        // Check if category has services
        if ($serviceCategory->services()->count() > 0) {
            return redirect()->back()->with('error', 'Cannot delete category with existing services');
        }

        // Delete photo if exists
        if ($serviceCategory->photo && Storage::disk('public')->exists($serviceCategory->photo)) {
            Storage::disk('public')->delete($serviceCategory->photo);
        }

        $serviceCategory->delete();

        return redirect()->back()->with('success', 'Service category deleted successfully');
    }
}
