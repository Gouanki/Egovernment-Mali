import { Head, Link } from '@inertiajs/react';

interface Props {
    transaction_id: string;
}

export default function PaymentFailed({ transaction_id }: Props) {
    return (
        <>
            <Head title="Payment Failed" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
                <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                            <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>

                        <h2 className="mb-2 text-2xl font-bold text-gray-900">Payment Failed</h2>
                        <p className="mb-6 text-gray-600">Unfortunately, your payment could not be processed. Please try again or contact support.</p>

                        <div className="mb-6 rounded-lg bg-gray-50 p-4">
                            <div className="text-sm text-gray-600">
                                <strong>Transaction ID:</strong> {transaction_id}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={() => window.history.back()}
                                className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                            >
                                Try Payment Again
                            </button>

                            <Link
                                href="/services"
                                className="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                            >
                                Back to Services
                            </Link>
                        </div>

                        <div className="mt-6 text-sm text-gray-500">
                            <p>If you continue to experience issues, please contact our support team.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
