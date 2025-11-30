import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from './Layout/Layout';

type FormField = {
    id: number;
    label: string;
    type: 'text' | 'textarea' | 'number' | 'date' | 'select' | 'file' | 'boolean';
    options?: string[];
    required: boolean;
    order: number;
};

export default function ApplicationEdit() {
    const { t } = useTranslation();
    const { application } = usePage().props as any;
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<Record<string, any>>({});
    const [documents, setDocuments] = useState<Record<string, File>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Load existing form data on component mount
    useEffect(() => {
        if (application?.data) {
            const existingData: Record<string, any> = {};
            application.data.forEach((item: any) => {
                existingData[item.form_field_id] = item.value;
            });
            setFormData(existingData);
        }
    }, [application]);

    const handleInputChange = (fieldId: number, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [fieldId]: value,
        }));
    };

    const handleFileChange = (fieldId: number, file: File | null) => {
        if (file) {
            setDocuments((prev) => ({
                ...prev,
                [fieldId]: file,
            }));
        } else {
            setDocuments((prev) => {
                const newDocs = { ...prev };
                delete newDocs[fieldId];
                return newDocs;
            });
        }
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
        setIsSubmitting(true);

        const formDataToSend = new FormData();
        formDataToSend.append('form_data', JSON.stringify(formData));

        // Add documents
        Object.entries(documents).forEach(([fieldId, file]) => {
            formDataToSend.append(`documents[${fieldId}]`, file);
        });

        const csrfToken = (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content;

        try {
            const response = await fetch(`/applications/${application.id}`, {
                method: 'POST',
                headers: {
                    'X-HTTP-Method-Override': 'PUT',
                    'X-CSRF-TOKEN': csrfToken || '',
                },
                body: formDataToSend,
            });

            const data = await response.json();

            if (data.success) {
                router.visit(`/applications/${application.id}`, {
                    method: 'get',
                });
            } else {
                alert(data.message || 'Failed to update application');
            }
        } catch (error) {
            alert('An error occurred while updating the application');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!application) {
        return (
            <Layout>
                <div className="container mx-auto my-4 min-h-auto rounded-[4px] border-2 border-gray-200 p-10 shadow-md">
                    <div className="py-12 text-center">
                        <h2 className="mb-4 text-2xl font-bold text-gray-800">Application Not Found</h2>
                        <p className="text-gray-600">The application you're trying to edit could not be found.</p>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <>
            <Head title={`Edit Application ${application.application_number} - Ne ka Seben`} />

            <Layout>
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
                                        <path
                                            stroke="currentColor"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="m1 9 4-4-4-4"
                                        />
                                    </svg>
                                    <a href="/client/dashboard" className="ms-1 text-sm font-medium text-gray-900 hover:text-blue-800">
                                        Dashboard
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
                                        <path
                                            stroke="currentColor"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="m1 9 4-4-4-4"
                                        />
                                    </svg>
                                    <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2">Edit {application.application_number}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>

                    {/* Title */}
                    <h1 className="my-6 text-3xl font-bold text-gray-900">Edit Application</h1>
                    <p className="mb-6 text-gray-600">Update your application information for {application.service?.title}</p>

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
                                Update
                            </li>
                        </ol>
                    </div>

                    {/* Step Content */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-gray-800">Update Application Form</h2>
                            <p className="text-gray-600">Modify the information for your application.</p>

                            <form className="grid grid-cols-1 space-y-4 md:grid-cols-2 md:gap-4">
                                {application.service?.form_fields?.map((field: FormField) => (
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
                                            <div>
                                                <input
                                                    type="file"
                                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                    onChange={(e) => handleFileChange(field.id, e.target.files?.[0] || null)}
                                                    required={field.required}
                                                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                                />
                                                {documents[field.id] && (
                                                    <p className="mt-1 text-sm text-green-600">Selected: {documents[field.id].name}</p>
                                                )}
                                            </div>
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
                            <p className="text-gray-600">Please review your updated application details before submitting.</p>

                            <div className="space-y-4 rounded-lg bg-gray-50 p-6">
                                <h3 className="mb-4 font-medium text-gray-900">Updated Application Summary</h3>

                                {/* Service Information */}
                                <div className="mb-6 rounded border bg-white p-4">
                                    <h4 className="mb-2 font-medium text-gray-900">Service Details</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-600">Service:</span>
                                            <span className="ml-2 font-medium text-gray-900">{application.service?.title}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Application:</span>
                                            <span className="ml-2 font-medium text-gray-900">{application.application_number}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Form Data */}
                                <div className="space-y-3">
                                    <h4 className="font-medium text-gray-900">Your Updated Information</h4>
                                    {application.service?.form_fields?.map((field: FormField) => {
                                        const fieldValue = formData[field.id];
                                        return (
                                            <div
                                                key={field.id}
                                                className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0"
                                            >
                                                <span className="font-medium text-gray-700">{field.label}:</span>
                                                <span className="text-gray-900">
                                                    {field.type === 'boolean' ? (
                                                        fieldValue ? (
                                                            'Yes'
                                                        ) : (
                                                            'No'
                                                        )
                                                    ) : field.type === 'file' ? (
                                                        documents[field.id] ? (
                                                            documents[field.id].name
                                                        ) : (
                                                            'No file selected'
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
                                        <input
                                            type="checkbox"
                                            className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            required
                                        />
                                        <label className="ml-2 block text-sm text-gray-900">
                                            I confirm that all updated information is accurate and complete. I understand that providing false
                                            information may result in rejection of my application.
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-semibold text-gray-800">Update Application</h2>
                            <p className="text-gray-600">Review your information and update your application.</p>

                            <div className="rounded-lg bg-green-50 p-6">
                                <div className="text-center">
                                    <div className="mb-4 text-4xl">📝</div>
                                    <h3 className="mb-2 text-lg font-medium text-gray-900">Ready to Update</h3>
                                    <p className="mb-4 text-gray-600">
                                        Your application is ready for update. Click the button below to save your changes.
                                    </p>

                                    <button
                                        type="button"
                                        className="inline-flex items-center rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <svg className="mr-2 -ml-1 h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="currentColor"
                                                        strokeWidth="4"
                                                    ></circle>
                                                    <path
                                                        className="opacity-75"
                                                        fill="currentColor"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    ></path>
                                                </svg>
                                                Updating...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fa fa-save mr-2"></i>
                                                Update Application
                                            </>
                                        )}
                                    </button>

                                    <p className="mt-4 text-xs text-gray-500">Your changes will be saved and logged in the application history</p>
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
                                disabled={isSubmitting}
                            >
                                Update Application
                            </button>
                        )}
                    </div>
                </div>
            </Layout>
        </>
    );
}
