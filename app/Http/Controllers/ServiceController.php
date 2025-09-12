<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Service_category;

use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::with(['serviceCategory', 'institution.location', 'formFields'])->get();
        $serviceCategories = Service_category::all();
        $institutions = \App\Models\Institution::all();

        // Check if this is an admin request or client request
        if (request()->is('admin/*')) {
            return inertia('Admin/Service', [
                'services' => $services,
                'serviceCategories' => $serviceCategories,
                'institutions' => $institutions
            ]);
        } else {
            // Client request - return services with form fields for client view
            return inertia('clients/Service', [
                'services' => $services->map(function ($service) {
                    return [
                        'id' => $service->id,
                        'title' => $service->title,
                        'code' => $service->code,
                        'description' => $service->description,
                        'service_category' => $service->serviceCategory,
                        'institution' => $service->institution,
                        'price' => $service->price,
                        'has_form' => $service->formFields->count() > 0,
                        'form_fields_count' => $service->formFields->count(),
                    ];
                }),
                'serviceCategories' => $serviceCategories
            ]);
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_category_id' => 'required|exists:service_categories,id',
            'institution_id' => 'nullable|exists:institutions,id',
            'code' => 'required|string|unique:services,code',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
        ]);

        $service = Service::create($validated);

        return redirect()->back()->with('success', 'Service created successfully');
    }

    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'service_category_id' => 'required|exists:service_categories,id',
            'institution_id' => 'nullable|exists:institutions,id',
            'code' => 'required|string|unique:services,code,' . $service->id,
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
        ]);

        $service->update($validated);

        return redirect()->back()->with('success', 'Service updated successfully');
    }

    public function destroy(Service $service)
    {
        $service->delete();

        return redirect()->back()->with('success', 'Service deleted successfully');
    }
}
