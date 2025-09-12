import { Head, Link } from '@inertiajs/react';

interface Props {
    transaction_id: string;
}

export default function PaymentPending({ transaction_id }: Props) {
    return (
        <>
            <Head title="Payment Processing" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
                <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
                            <svg className="h-8 w-8 animate-spin text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                />
                            </svg>
                        </div>

                        <h2 className="mb-2 text-2xl font-bold text-gray-900">Payment Processing</h2>
                        <p className="mb-6 text-gray-600">Your payment is being processed. This may take a few moments.</p>

                        <div className="mb-6 rounded-lg bg-gray-50 p-4">
                            <div className="text-sm text-gray-600">
                                <strong>Transaction ID:</strong> {transaction_id}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Link
                                href="/services"
                                className="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                            >
                                Back to Services
                            </Link>
                        </div>

                        <div className="mt-6 text-sm text-gray-500">
                            <p>Please do not close this page while we process your payment.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
