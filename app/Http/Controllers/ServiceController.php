<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Service_category;
use App\Http\Requests\StoreServiceRequest;
use App\Http\Requests\UpdateServiceRequest;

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
                        'subcategories' => $service->subcategories,
                        'subcategory_pricing' => $service->subcategory_pricing,
                        'has_form' => $service->formFields->count() > 0,
                        'form_fields_count' => $service->formFields->count(),
                    ];
                }),
                'serviceCategories' => $serviceCategories
            ]);
        }
    }

    public function store(StoreServiceRequest $request)
    {
        $validated = $request->validated();

        $service = Service::create($validated);

        return redirect()->back()->with('success', 'Service created successfully');
    }

    public function update(UpdateServiceRequest $request, Service $service)
    {
        $validated = $request->validated();

        $service->update($validated);

        return redirect()->back()->with('success', 'Service updated successfully');
    }

    public function destroy(Service $service)
    {
        $service->delete();

        return redirect()->back()->with('success', 'Service deleted successfully');
    }

    public function search(Request $request)
    {
        $query = $request->get('q', '');
        $categoryId = $request->get('category_id');

        $services = Service::with(['serviceCategory', 'institution.location', 'formFields'])
            ->when($query, function ($q) use ($query) {
                $q->where(function ($subQuery) use ($query) {
                    $subQuery->where('title', 'like', "%{$query}%")
                            ->orWhere('description', 'like', "%{$query}%")
                            ->orWhere('code', 'like', "%{$query}%");
                });
            })
            ->when($categoryId, function ($q) use ($categoryId) {
                $q->where('service_category_id', $categoryId);
            })
            ->limit(10) // Limit results for search
            ->get();

        return response()->json([
            'services' => $services->map(function ($service) {
                return [
                    'id' => $service->id,
                    'title' => $service->title,
                    'code' => $service->code,
                    'description' => $service->description,
                    'service_category' => $service->serviceCategory,
                    'institution' => $service->institution,
                    'price' => $service->price,
                    'subcategories' => $service->subcategories,
                    'subcategory_pricing' => $service->subcategory_pricing,
                    'has_form' => $service->formFields->count() > 0,
                    'form_fields_count' => $service->formFields->count(),
                ];
            })
        ]);
    }
}
