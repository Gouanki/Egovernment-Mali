<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateServiceRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Allow all authenticated users for now
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Convert comma-separated subcategories string to array
        if ($this->has('subcategories') && is_string($this->subcategories) && !empty($this->subcategories)) {
            $this->merge([
                'subcategories' => array_map('trim', explode(',', $this->subcategories))
            ]);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'service_category_id' => 'required|exists:service_categories,id',
            'institution_id' => 'nullable|exists:institutions,id',
            'code' => 'required|string|unique:services,code,' . $this->route('service')->id,
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
            'subcategories' => 'nullable|array',
            'subcategories.*' => 'string|max:255',
            'subcategory_pricing' => 'nullable|array',
        ];
    }
}
