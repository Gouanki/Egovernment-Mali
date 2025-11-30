import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from './Layout/Layout';

export default function ApplicationDetail() {
    const { t } = useTranslation();
    const { application } = usePage().props as any;
    const [isCancelling, setIsCancelling] = useState(false);
    const [showCancelConfirm, setShowCancelConfirm] = useState(false);

    const getStatusColor = (status?: string) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            in_review: 'bg-blue-100 text-blue-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            completed: 'bg-green-100 text-green-800',
            cancelled: 'bg-gray-100 text-gray-800',
        };
        return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    const getStatusText = (status?: string) => {
        const texts = {
            pending: t('pending', 'Pending'),
            in_review: t('in_review', 'In Review'),
            approved: t('approved', 'Approved'),
            rejected: t('rejected', 'Rejected'),
            completed: t('completed', 'Completed'),
            cancelled: t('cancelled', 'Cancelled'),
        };
        return texts[status as keyof typeof texts] || status || t('unknown', 'Unknown');
    };

    const handleCancel = async () => {
        if (!application?.id) {
            alert('Application ID not found');
            return;
        }

        setIsCancelling(true);
        try {
            const response = await fetch(`/api/applications/${application.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            });

            const data = await response.json();

            if (data.success) {
                // Redirect to dashboard with success message
                router.visit('/client/dashboard', {
                    method: 'get',
                    data: { success: 'Application cancelled successfully' },
                });
            } else {
                alert(data.message || 'Failed to cancel application');
            }
        } catch (error) {
            alert('An error occurred while cancelling the application');
        } finally {
            setIsCancelling(false);
            setShowCancelConfirm(false);
        }
    };

    if (!application) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-4xl">
                        <div className="rounded-lg bg-red-50 p-6 text-center">
                            <h2 className="mb-2 text-xl font-semibold text-red-800">{t('error', 'Error')}</h2>
                            <p className="text-red-600">{t('application_not_found', 'Application not found')}</p>
                            <button
                                onClick={() => router.visit('/client/dashboard')}
                                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                            >
                                {t('back_to_dashboard', 'Back to Dashboard')}
                            </button>
                        </div>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <>
            <Head title={`Application ${application?.application_number || 'Details'} - Ne ka Seben`} />

            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-4xl">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">{t('application_details', 'Application Details')}</h1>
                                    <p className="mt-2 text-gray-600">
                                        {application?.application_number || t('unknown_application', 'Unknown Application')}
                                    </p>
                                </div>
                                <span className={`rounded-full px-4 py-2 text-sm font-medium ${getStatusColor(application?.status)}`}>
                                    {getStatusText(application?.status)}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            {/* Main Content */}
                            <div className="space-y-6 lg:col-span-2">
                                {/* Application Information */}
                                <div className="rounded-lg bg-white p-6 shadow-lg">
                                    <h2 className="mb-4 text-xl font-semibold text-gray-900">
                                        {t('application_information', 'Application Information')}
                                    </h2>
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">{t('service', 'Service')}</label>
                                            <p className="mt-1 text-gray-900">{application.service?.title || t('not_available', 'Not available')}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">{t('submitted_at', 'Submitted At')}</label>
                                            <p className="mt-1 text-gray-900">{new Date(application.created_at).toLocaleDateString()}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">{t('last_updated', 'Last Updated')}</label>
                                            <p className="mt-1 text-gray-900">{new Date(application.updated_at).toLocaleDateString()}</p>
                                        </div>
                                        {application.location && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">{t('location', 'Location')}</label>
                                                <p className="mt-1 text-gray-900">{application.location.name}</p>
                                            </div>
                                        )}
                                        {application.institution && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">{t('institution', 'Institution')}</label>
                                                <p className="mt-1 text-gray-900">{application.institution.name}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Form Data */}
                                {application.data && application.data.length > 0 && (
                                    <div className="rounded-lg bg-white p-6 shadow-lg">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900">{t('form_data', 'Form Data')}</h2>
                                        <div className="space-y-4">
                                            {application.data.map((item: any) => (
                                                <div key={item.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                                                    <label className="block text-sm font-medium text-gray-700">
                                                        {item.formField?.label ||
                                                            item.form_field?.label ||
                                                            (item.form_field_id ? `Field ${item.form_field_id}` : t('custom_field', 'Custom Field'))}
                                                    </label>
                                                    <p className="mt-1 text-gray-900">{item.value || t('no_value', 'No value provided')}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Documents */}
                                {application.documents && application.documents.length > 0 && (
                                    <div className="rounded-lg bg-white p-6 shadow-lg">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900">{t('documents', 'Documents')}</h2>
                                        <div className="space-y-3">
                                            {application.documents.map((doc: any) => (
                                                <div key={doc.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                                                    <div>
                                                        <p className="font-medium text-gray-900">{doc.description}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {t('uploaded_at', 'Uploaded')}: {new Date(doc.created_at).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <a
                                                        href={`/applications/${application.id}/documents/${doc.id}/download`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
                                                    >
                                                        {t('download', 'Download')}
                                                    </a>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Actions */}
                                <div className="rounded-lg bg-white p-6 shadow-lg">
                                    <h2 className="mb-4 text-xl font-semibold text-gray-900">{t('actions', 'Actions')}</h2>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => router.visit('/client/dashboard')}
                                            className="w-full rounded-lg bg-gray-600 px-4 py-2 text-white transition-colors hover:bg-gray-700"
                                        >
                                            {t('back_to_dashboard', 'Back to Dashboard')}
                                        </button>
                                        {application?.status === 'pending' && (
                                            <div className="space-y-3">
                                                <a
                                                    href={`/applications/${application.id}/edit`}
                                                    className="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-white transition-colors hover:bg-blue-700"
                                                >
                                                    {t('edit_application', 'Edit Application')}
                                                </a>
                                                <button
                                                    onClick={() => setShowCancelConfirm(true)}
                                                    disabled={isCancelling}
                                                    className="w-full rounded-lg bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                                                >
                                                    {isCancelling ? t('cancelling', 'Cancelling...') : t('cancel_application', 'Cancel Application')}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* History */}
                                {application.history && application.history.length > 0 && (
                                    <div className="rounded-lg bg-white p-6 shadow-lg">
                                        <h2 className="mb-4 text-xl font-semibold text-gray-900">
                                            {t('application_history', 'Application History')}
                                        </h2>
                                        <div className="space-y-3">
                                            {application.history.map((entry: any) => (
                                                <div key={entry.id} className="rounded-lg border border-gray-200 p-3">
                                                    <p className="font-medium text-gray-900 capitalize">{entry.action.replace('_', ' ')}</p>
                                                    <p className="text-sm text-gray-500">{new Date(entry.created_at).toLocaleDateString()}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Cancel Confirmation Modal */}
                        {showCancelConfirm && (
                            <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
                                <div className="mx-4 w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900">{t('confirm_cancellation', 'Confirm Cancellation')}</h3>
                                    <div className="mb-6">
                                        <div className="flex items-start space-x-3">
                                            <div className="flex-shrink-0">
                                                <svg className="h-6 w-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-700">
                                                    {t('cancel_confirmation_message', 'Are you sure you want to cancel this application?')}
                                                </p>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    {t(
                                                        'cancel_warning',
                                                        'This action cannot be undone and will permanently remove your application.',
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => setShowCancelConfirm(false)}
                                            className="flex-1 rounded-lg bg-gray-100 px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-200"
                                        >
                                            {t('keep_application', 'Keep Application')}
                                        </button>
                                        <button
                                            onClick={handleCancel}
                                            disabled={isCancelling}
                                            className="flex-1 rounded-lg bg-red-600 px-4 py-3 font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                                        >
                                            {isCancelling ? (
                                                <div className="flex items-center justify-center">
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
                                                    {t('cancelling', 'Cancelling...')}
                                                </div>
                                            ) : (
                                                t('cancel_application', 'Cancel Application')
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </Layout>
        </>
    );
}
