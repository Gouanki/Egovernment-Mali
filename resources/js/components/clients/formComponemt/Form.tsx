import { useState } from 'react';

type FormField = {
    id: number;
    label: string;
    type: 'text' | 'textarea' | 'number' | 'date' | 'select' | 'file' | 'boolean';
    options?: string[];
    required: boolean;
    order: number;
};

type Service = {
    id: number;
    title: string;
    code: string;
    description: string;
    service_category: {
        name: string;
    };
    form_fields: FormField[];
};

type FormProps = {
    service?: Service;
};

export default function Form({ service }: FormProps) {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<Record<string, any>>({});

    if (!service) {
        return (
            <div className="container mx-auto my-4 min-h-auto rounded-[4px] border-2 border-gray-200 p-10 shadow-md">
                <div className="py-12 text-center">
                    <h2 className="mb-4 text-2xl font-bold text-gray-800">No Service Selected</h2>
                    <p className="text-gray-600">Please select a service to apply for.</p>
                </div>
            </div>
        );
    }

    const handleInputChange = (fieldId: number, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [fieldId]: value,
        }));
    };

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        console.log('Starting application submission...');
        console.log('Service ID:', service.id);
        console.log('Form data:', formData);

        const formDataToSend = new FormData();
        formDataToSend.append('service_id', service.id.toString());

        // Add form data
        const formDataJson: Record<string, any> = {};
        Object.keys(formData).forEach((fieldId) => {
            const value = formData[fieldId];
            if (value instanceof File) {
                formDataToSend.append(`documents[${fieldId}]`, value);
                console.log(`Added file for field ${fieldId}:`, value.name);
            } else {
                formDataJson[fieldId] = value;
            }
        });

        const jsonString = JSON.stringify(formDataJson);
        console.log('JSON form data:', jsonString);
        formDataToSend.append('form_data', jsonString);

        // Get CSRF token with better error handling
        const csrfMeta = document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement;
        const csrfToken = csrfMeta?.content;

        console.log('CSRF meta element found:', !!csrfMeta);
        console.log('CSRF token value:', csrfToken ? 'present' : 'missing');

        if (!csrfToken) {
            alert('CSRF token not found. Please refresh the page and try again.');
            return;
        }

        try {
            console.log('Sending request to /applications...');
            const response = await fetch('/applications', {
                method: 'POST',
                body: formDataToSend,
                headers: {
                    'X-CSRF-TOKEN': csrfToken,
                    Accept: 'application/json',
                },
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', Object.fromEntries(response.headers.entries()));

            const result = await response.json();
            console.log('Response data:', result);

            if (response.ok && result.success) {
                alert('Application submitted successfully! Application Number: ' + result.application.application_number);
                // Redirect to client dashboard
                window.location.href = '/client/dashboard';
            } else {
                console.error('Server returned error:', result.message);
                alert('Failed to submit application: ' + (result.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Network or parsing error:', error);
            alert('An error occurred while submitting the application. Check console for details.');
        }
    };

    return (
        <div className="container mx-auto my-4 min-h-auto rounded-[4px] border-2 border-gray-200 p-10 shadow-md">
            <nav className="flex" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                    <li className="inline-flex items-center">
                        <a href="/" className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-blue-800">
                            <svg
                                className="me-2.5 h-3 w-3"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                            </svg>
                            Home
                        </a>
                    </li>
                    <li>
                        <div className="flex items-center">
                            <svg
                                className="mx-1 h-3 w-3 text-gray-400 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 6 10"
                            >
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4" />
                            </svg>
                            <a href="/services" className="ms-1 text-sm font-medium text-gray-900 hover:text-blue-800">
                                Services
                            </a>
                        </div>
                    </li>
                    <li aria-current="page">
                        <div className="flex items-center">
                            <svg
                                className="mx-1 h-3 w-3 text-gray-400 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 6 10"
                            >
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4" />
                            </svg>
                            <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2">{service.title}</span>
                        </div>
                    </li>
                </ol>
            </nav>

            {/* Title */}
            <h1 className="my-6 text-3xl font-bold text-gray-900">{service.title} Application</h1>

            {/* Stepper header */}
            <div className="my-5 flex items-center justify-between">
                <ol className="flex w-full items-center text-center text-sm font-medium text-gray-500 sm:text-base">
                    <li
                        className={`flex items-center after:mx-6 after:hidden after:h-1 after:w-full after:border-1 after:border-b after:border-gray-200 sm:after:inline-block sm:after:content-[''] md:w-full xl:after:mx-10 ${currentStep >= 1 ? 'text-blue-600' : ''}`}
                    >
                        <span className="flex items-center after:mx-2 after:text-gray-200 after:content-['/'] sm:after:hidden">
                            <svg
                                className={`me-2.5 h-3.5 w-3.5 sm:h-4 sm:w-4 ${currentStep >= 1 ? 'text-blue-600' : ''}`}
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                            </svg>
                            Application
                        </span>
                    </li>
                    <li
                        className={`flex items-center after:mx-6 after:hidden after:h-1 after:w-full after:border-1 after:border-b after:border-gray-200 after:content-[''] sm:after:inline-block md:w-full xl:after:mx-10 ${currentStep >= 2 ? 'text-blue-600' : ''}`}
                    >
                        <span className="flex items-center after:mx-2 after:text-gray-200 after:content-['/'] sm:after:hidden">
                            <span className="me-2">2</span>
                            Confirmation
                        </span>
                    </li>
                    <li className={`flex items-center ${currentStep >= 3 ? 'text-blue-600' : ''}`}>
                        <span className="me-2">3</span>
                        Submit
                    </li>
                </ol>
            </div>
            {/* Stepper end */}

            {/* Step Content */}
            {currentStep === 1 && (
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-gray-800">Application Form</h2>
                    <p className="text-gray-600">Please fill out the following information to apply for {service.title}.</p>

                    <form className="grid grid-cols-1 space-y-4 md:grid-cols-2 md:gap-4">
                        {service.form_fields?.map((field: FormField) => (
                            <div key={field.id} className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    {field.label}
                                    {field.required && <span className="ml-1 text-red-500">*</span>}
                                </label>

                                {field.type === 'text' && (
                                    <input
                                        type="text"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    />
                                )}

                                {field.type === 'textarea' && (
                                    <textarea
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        rows={4}
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    />
                                )}

                                {field.type === 'number' && (
                                    <input
                                        type="number"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        placeholder="Enter number"
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    />
                                )}

                                {field.type === 'date' && (
                                    <input
                                        type="date"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    />
                                )}

                                {field.type === 'select' && (
                                    <select
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    >
                                        <option value="">Select {field.label.toLowerCase()}</option>
                                        {field.options?.map((option, idx) => (
                                            <option key={idx} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                )}

                                {field.type === 'file' && (
                                    <input
                                        type="file"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        onChange={(e) => handleInputChange(field.id, e.target.files?.[0])}
                                        required={field.required}
                                    />
                                )}

                                {field.type === 'boolean' && (
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            checked={formData[field.id] || false}
                                            onChange={(e) => handleInputChange(field.id, e.target.checked)}
                                            required={field.required}
                                        />
                                        <label className="ml-2 block text-sm text-gray-900">{field.label}</label>
                                    </div>
                                )}
                            </div>
                        ))}
                    </form>
                </div>
            )}

            {currentStep === 2 && (
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-gray-800">Confirmation</h2>
                    <p className="text-gray-600">Please review your application details before submitting.</p>

                    <div className="space-y-4 rounded-lg bg-gray-50 p-6">
                        <h3 className="mb-4 font-medium text-gray-900">Application Summary</h3>

                        {/* Service Information */}
                        <div className="mb-6 rounded border bg-white p-4">
                            <h4 className="mb-2 font-medium text-gray-900">Service Details</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-600">Service:</span>
                                    <span className="ml-2 font-medium text-gray-900">{service.title}</span>
                                </div>
                                <div>
                                    <span className="text-gray-600">Category:</span>
                                    <span className="ml-2 font-medium text-gray-900">{service.service_category?.name}</span>
                                </div>
                                <div>
                                    <span className="text-gray-600">Code:</span>
                                    <span className="ml-2 font-medium text-gray-900">{service.code}</span>
                                </div>
                            </div>
                        </div>

                        {/* Form Data */}
                        <div className="space-y-3">
                            <h4 className="font-medium text-gray-900">Your Information</h4>
                            {service.form_fields?.map((field: FormField) => {
                                const fieldValue = formData[field.id];
                                return (
                                    <div key={field.id} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                                        <span className="font-medium text-gray-700">{field.label}:</span>
                                        <span className="text-gray-900">
                                            {field.type === 'boolean' ? (
                                                fieldValue ? (
                                                    'Yes'
                                                ) : (
                                                    'No'
                                                )
                                            ) : field.type === 'file' ? (
                                                fieldValue ? (
                                                    'File uploaded'
                                                ) : (
                                                    'No file uploaded'
                                                )
                                            ) : fieldValue !== undefined && fieldValue !== '' ? (
                                                fieldValue
                                            ) : (
                                                <span className="text-red-500 italic">Not provided</span>
                                            )}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Terms and Conditions */}
                        <div className="mt-6 rounded border border-yellow-200 bg-yellow-50 p-4">
                            <div className="flex items-start">
                                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" required />
                                <label className="ml-2 block text-sm text-gray-900">
                                    I confirm that all information provided is accurate and complete. I understand that providing false information
                                    may result in rejection of my application.
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {currentStep === 3 && (
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-gray-800">Submit Application</h2>
                    <p className="text-gray-600">Review your information and submit your application.</p>

                    <div className="rounded-lg bg-green-50 p-6">
                        <div className="text-center">
                            <div className="mb-4 text-4xl">📋</div>
                            <h3 className="mb-2 text-lg font-medium text-gray-900">Ready to Submit</h3>
                            <p className="mb-4 text-gray-600">
                                Your application is ready for submission. Click the button below to complete your application.
                            </p>

                            <button
                                type="button"
                                className="inline-flex items-center rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                                onClick={handleSubmit}
                            >
                                <i className="fa fa-paper-plane mr-2"></i>
                                Submit Application
                            </button>

                            <p className="mt-4 text-xs text-gray-500">Your application will be processed within 24-48 hours</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-6 flex justify-between">
                <button
                    type="button"
                    className="inline-flex items-center rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                >
                    Previous
                </button>

                {currentStep < 3 ? (
                    <button
                        type="button"
                        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                        onClick={handleNext}
                    >
                        Next
                    </button>
                ) : (
                    <button
                        type="button"
                        className="inline-flex items-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                        onClick={handleSubmit}
                    >
                        Submit Application
                    </button>
                )}
            </div>
        </div>
    );
}
