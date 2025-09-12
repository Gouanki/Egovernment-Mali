<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FormController extends Controller
{
    public function formStepper()
    {
        return Inertia::render('clients/FormStepper');
    }

    public function serviceFormStepper(Service $service)
    {
        // Load service with form fields ordered by order
        $service->load(['formFields' => function($query) {
            $query->orderBy('order');
        }, 'serviceCategory']);

        // Check if service has form fields
        if ($service->formFields->count() === 0) {
            return redirect()->route('client.services')->with('error', 'This service does not have an application form available yet.');
        }

        return Inertia::render('clients/FormStepper', [
            'service' => [
                'id' => $service->id,
                'title' => $service->title,
                'code' => $service->code,
                'description' => $service->description,
                'service_category' => $service->serviceCategory,
                'form_fields' => $service->formFields->map(function($field) {
                    return [
                        'id' => $field->id,
                        'label' => $field->label,
                        'type' => $field->type,
                        'options' => $field->options,
                        'required' => $field->required,
                        'order' => $field->order,
                    ];
                }),
            ]
        ]);
    }
}
