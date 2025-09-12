<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Form_field;
use Illuminate\Http\Request;

class ServiceFormController extends Controller
{
    public function index()
    {
        $services = Service::with(['formFields' => function($query) {
            $query->orderBy('order');
        }])->get();

        return inertia('Admin/ServiceForm', [
            'services' => $services
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => 'required|exists:services,id',
            'fields' => 'required|array|min:1',
            'fields.*.label' => 'required|string|max:255',
            'fields.*.type' => 'required|in:text,textarea,number,date,select,file,boolean',
            'fields.*.options' => 'nullable|array',
            'fields.*.required' => 'boolean',
            'fields.*.order' => 'integer|min:0',
        ]);

        // Delete existing form fields for this service
        Form_field::where('service_id', $validated['service_id'])->delete();

        // Create new form fields
        foreach ($validated['fields'] as $fieldData) {
            Form_field::create([
                'service_id' => $validated['service_id'],
                'label' => $fieldData['label'],
                'type' => $fieldData['type'],
                'options' => $fieldData['options'] ?? null,
                'validation_rules' => null, // Can be extended later
                'required' => $fieldData['required'] ?? false,
                'order' => $fieldData['order'] ?? 0,
            ]);
        }

        return redirect()->back()->with('success', 'Service form configuration saved successfully');
    }

    public function show(Service $service)
    {
        $service->load(['formFields' => function($query) {
            $query->orderBy('order');
        }]);

        return response()->json($service);
    }

    public function destroy(Service $service)
    {
        Form_field::where('service_id', $service->id)->delete();

        return redirect()->back()->with('success', 'Service form configuration deleted successfully');
    }
}
