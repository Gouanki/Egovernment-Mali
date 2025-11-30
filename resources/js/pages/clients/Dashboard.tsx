import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from './Layout/Layout';

export default function Dashboard() {
    const { t } = useTranslation();
    const { auth, applications, stats } = usePage().props as any;
    const [cancellingId, setCancellingId] = useState<number | null>(null);
    const [showCancelConfirm, setShowCancelConfirm] = useState<number | null>(null);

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

    const handleCancel = async (applicationId: number) => {
        setCancellingId(applicationId);
        try {
            const response = await fetch(`/api/applications/${applicationId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            });

            const data = await response.json();

            if (data.success) {
                // Reload the page to update the applications list
                window.location.reload();
            } else {
                alert(data.message || 'Failed to cancel application');
            }
        } catch (error) {
            alert('An error occurred while cancelling the application');
        } finally {
            setCancellingId(null);
            setShowCancelConfirm(null);
        }
    };

    return (
        <>
            <Head title="Dashboard - Ne ka Seben" />

            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-12 text-center">
                            <h1 className="mb-4 text-4xl font-bold text-gray-900">
                                {t('welcome')}, {auth.user?.name}!
                            </h1>
                            <p className="text-xl text-gray-600">{t('dashboard_welcome_message')}</p>
                        </div>

                        {/* Statistics Cards */}
                        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-lg bg-white p-6 text-center shadow-lg">
                                <div className="mb-2 text-3xl font-bold text-blue-600">{stats.total_applications}</div>
                                <div className="text-gray-600">{t('total_applications', 'Total Applications')}</div>
                            </div>
                            <div className="rounded-lg bg-white p-6 text-center shadow-lg">
                                <div className="mb-2 text-3xl font-bold text-yellow-600">{stats.pending_applications}</div>
                                <div className="text-gray-600">{t('pending_applications', 'Pending')}</div>
                            </div>
                            <div className="rounded-lg bg-white p-6 text-center shadow-lg">
                                <div className="mb-2 text-3xl font-bold text-blue-600">{stats.in_review_applications}</div>
                                <div className="text-gray-600">{t('in_review_applications', 'In Review')}</div>
                            </div>
                            <div className="rounded-lg bg-white p-6 text-center shadow-lg">
                                <div className="mb-2 text-3xl font-bold text-green-600">
                                    {stats.approved_applications + stats.completed_applications}
                                </div>
                                <div className="text-gray-600">{t('approved_completed', 'Approved/Completed')}</div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                            {/* Available Services */}
                            <div className="rounded-lg bg-white p-6 shadow-lg transition-shadow hover:shadow-xl">
                                <div className="mb-4 flex items-center">
                                    <div className="rounded-full bg-green-100 p-3">
                                        <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="ml-4 text-lg font-semibold text-gray-900">{t('available_services')}</h3>
                                </div>
                                <p className="mb-4 text-gray-600">{t('browse_apply_services')}</p>
                                <a
                                    href="/services"
                                    className="block w-full rounded-lg bg-green-600 px-4 py-2 text-center text-white transition-colors hover:bg-green-700"
                                >
                                    {t('browse_services')}
                                </a>
                            </div>

                            {/* Profile Settings */}
                            <div className="rounded-lg bg-white p-6 shadow-lg transition-shadow hover:shadow-xl">
                                <div className="mb-4 flex items-center">
                                    <div className="rounded-full bg-purple-100 p-3">
                                        <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="ml-4 text-lg font-semibold text-gray-900">{t('profile_settings')}</h3>
                                </div>
                                <p className="mb-4 text-gray-600">{t('manage_personal_info')}</p>
                                <a
                                    href="/client/profile"
                                    className="block w-full rounded-lg bg-purple-600 px-4 py-2 text-center text-white transition-colors hover:bg-purple-700"
                                >
                                    {t('manage_profile')}
                                </a>
                            </div>

                            {/* Support */}
                            <div className="rounded-lg bg-white p-6 shadow-lg transition-shadow hover:shadow-xl">
                                <div className="mb-4 flex items-center">
                                    <div className="rounded-full bg-orange-100 p-3">
                                        <svg className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="ml-4 text-lg font-semibold text-gray-900">{t('help_support', 'Help & Support')}</h3>
                                </div>
                                <p className="mb-4 text-gray-600">{t('get_help_support', 'Get help and support')}</p>
                                <a
                                    href="/help"
                                    className="block w-full rounded-lg bg-orange-600 px-4 py-2 text-center text-white transition-colors hover:bg-orange-700"
                                >
                                    {t('contact_support', 'Contact Support')}
                                </a>
                            </div>
                        </div>

                        {/* Applications List */}
                        <div className="mb-8 rounded-lg bg-white p-6 shadow-lg">
                            <div className="mb-6 flex items-center justify-between">
                                <h3 className="text-xl font-semibold text-gray-900">{t('my_applications', 'My Applications')}</h3>
                                <Link href="/services" className="rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700">
                                    {t('new_application', 'New Application')}
                                </Link>
                            </div>

                            {applications.length > 0 ? (
                                <div className="space-y-4">
                                    {applications.map((application: any) => (
                                        <div key={application.id} className="rounded-lg border border-gray-200 p-4 transition-shadow hover:shadow-md">
                                            <div className="mb-3 flex items-start justify-between">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900">{application.application_number}</h4>
                                                    <p className="text-gray-600">
                                                        {application.service?.title || t('unknown_service', 'Unknown Service')} -{' '}
                                                        {application.service?.category || t('unknown_category', 'Unknown Category')}
                                                    </p>
                                                </div>
                                                <span className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(application?.status)}`}>
                                                    {getStatusText(application?.status)}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                                                <div>
                                                    <span className="font-medium">{t('submitted', 'Submitted')}:</span>
                                                    <span className="ml-2">{new Date(application.submitted_at).toLocaleDateString()}</span>
                                                </div>
                                                <div>
                                                    <span className="font-medium">{t('last_updated', 'Last Updated')}:</span>
                                                    <span className="ml-2">{new Date(application.updated_at).toLocaleDateString()}</span>
                                                </div>
                                                <div>
                                                    <span className="font-medium">{t('documents', 'Documents')}:</span>
                                                    <span className="ml-2">{application.documents_count}</span>
                                                </div>
                                            </div>

                                            {application.latest_history && (
                                                <div className="mt-3 border-t border-gray-100 pt-3">
                                                    <p className="text-sm text-gray-600">
                                                        <span className="font-medium">{t('latest_update', 'Latest Update')}:</span>
                                                        <span className="ml-2">{application.latest_history.action}</span>
                                                        <span className="ml-2 text-gray-400">
                                                            ({new Date(application.latest_history.created_at).toLocaleDateString()})
                                                        </span>
                                                    </p>
                                                </div>
                                            )}

                                            <div className="mt-4 flex space-x-2">
                                                <a
                                                    href={`/applications/${application.id}`}
                                                    className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 transition-colors hover:bg-gray-200"
                                                >
                                                    {t('view_details', 'View Details')}
                                                </a>
                                                {application.status === 'pending' && (
                                                    <>
                                                        <a
                                                            href={`/applications/${application.id}/edit`}
                                                            className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700 transition-colors hover:bg-blue-200"
                                                        >
                                                            {t('edit', 'Edit')}
                                                        </a>
                                                        <button
                                                            onClick={() => setShowCancelConfirm(application.id)}
                                                            disabled={cancellingId === application.id}
                                                            className="rounded bg-red-100 px-3 py-1 text-sm text-red-700 transition-colors hover:bg-red-200 disabled:opacity-50"
                                                        >
                                                            {cancellingId === application.id
                                                                ? t('cancelling', 'Cancelling...')
                                                                : t('cancel_application', 'Cancel')}
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-12 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        />
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">{t('no_applications', 'No applications')}</h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {t('no_applications_desc', "You haven't submitted any applications yet.")}
                                    </p>
                                    <div className="mt-6">
                                        <Link
                                            href="/services"
                                            className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                                        >
                                            {t('submit_first_application', 'Submit your first application')}
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Cancel Confirmation Modal */}
                {showCancelConfirm && (
                    <>
                        {/* Backdrop */}
                        <div className="bg-opacity-50 fixed inset-0 z-40 bg-black/75" onClick={() => setShowCancelConfirm(null)} />

                        {/* Modal Content */}
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <div className="relative mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
                                {/* Close button */}
                                <button
                                    onClick={() => setShowCancelConfirm(null)}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                <div className="pr-8">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900">{t('confirm_cancellation', 'Confirm Cancellation')}</h3>
                                    <p className="mb-6 text-gray-600">
                                        {t(
                                            'cancel_confirmation_message',
                                            'Are you sure you want to cancel this application? This action cannot be undone.',
                                        )}
                                    </p>
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => setShowCancelConfirm(null)}
                                            className="flex-1 rounded-lg bg-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-400"
                                        >
                                            {t('cancel', 'Cancel')}
                                        </button>
                                        <button
                                            onClick={() => handleCancel(showCancelConfirm)}
                                            disabled={cancellingId !== null}
                                            className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                                        >
                                            {cancellingId !== null ? t('cancelling', 'Cancelling...') : t('confirm', 'Confirm')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </Layout>
        </>
    );
}
