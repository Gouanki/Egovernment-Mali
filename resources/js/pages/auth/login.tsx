import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';

export default function Login({
    status,
    canResetPassword,
    rateLimitRemaining,
    errors: serverErrors,
}: {
    status?: string;
    canResetPassword: boolean;
    rateLimitRemaining?: number | null;
    errors?: any;
}) {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors, reset } = useForm({
        identifier: '',
        password: '',
        remember: false as boolean,
    });
    const { props } = usePage();

    const [showPassword, setShowPassword] = useState(false);
    const [timeRemaining, setTimeRemaining] = useState<number | null>(rateLimitRemaining || null);

    useEffect(() => {
        // Initialize countdown from props or flash data
        let initialTime = rateLimitRemaining || null;

        // Check for rate limit data from flash/session (after failed login)
        if (!initialTime && props && (props as any).rateLimitRemaining) {
            initialTime = (props as any).rateLimitRemaining;
        }

        setTimeRemaining(initialTime);
    }, [rateLimitRemaining, props]);

    // Countdown timer effect
    useEffect(() => {
        if (timeRemaining && timeRemaining > 0) {
            const timer = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [timeRemaining]);

    // Auto-refresh page when rate limit expires
    useEffect(() => {
        if (timeRemaining === 0) {
            window.location.reload();
        }
    }, [timeRemaining]);

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        // Clear any existing errors
        reset();

        post('/login', {
            onSuccess: (page) => {
                // Handle successful login - let the backend redirect
            },
            onError: (errors) => {
                // Handle login errors - stay on login page
            },
            onFinish: () => {
                // Always stay on login page after form submission
            },
        });
    };

    return (
        <>
            <Head title="Login - Ne ka Seben" />

            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#1A3A6C] to-[#2C5EA0] px-4">
                <div className="w-full max-w-md space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <div className="mb-6 flex justify-center">
                            <img
                                src="/clients/images/Mali.svg"
                                alt="Government Logo"
                                className="h-16 w-16 rounded-full border-4 border-white shadow-lg"
                            />
                        </div>
                        <h2 className="mb-2 text-3xl font-bold text-white">{t('welcome_back')}</h2>
                        <p className="text-blue-100">{t('sign_in_to_continue')}</p>
                    </div>

                    {/* Login Form */}
                    <div className="rounded-2xl bg-white p-8 shadow-2xl">
                        {status && (
                            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4">
                                <p className="text-sm font-medium text-green-800">{status}</p>
                            </div>
                        )}

                        {/* Rate Limiting Warning */}
                        {timeRemaining && timeRemaining > 0 && (
                            <div className="mb-6 rounded-lg border border-orange-200 bg-orange-50 p-4">
                                <div className="flex items-center">
                                    <FiLock className="h-5 w-5 text-orange-600" />
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-orange-800">
                                            Too many login attempts. Please try again in {timeRemaining} seconds.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            {/* Identifier Field */}
                            <div>
                                <label htmlFor="identifier" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('identifier')} (Email, National ID, or Phone)
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiMail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="identifier"
                                        type="text"
                                        name="identifier"
                                        value={data.identifier}
                                        className={`block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C] ${
                                            timeRemaining && timeRemaining > 0 ? 'cursor-not-allowed opacity-50' : ''
                                        }`}
                                        placeholder="Enter email, national ID, or phone"
                                        autoComplete="username"
                                        autoFocus
                                        onChange={(e) => setData('identifier', e.target.value)}
                                        disabled={Boolean(timeRemaining && timeRemaining > 0)}
                                        required
                                    />
                                </div>
                                {errors.identifier && <p className="mt-1 text-sm text-red-600">{errors.identifier}</p>}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('password')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        className={`block w-full rounded-lg border border-gray-300 py-3 pr-10 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C] ${
                                            timeRemaining && timeRemaining > 0 ? 'cursor-not-allowed opacity-50' : ''
                                        }`}
                                        placeholder={t('enter_password')}
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        disabled={Boolean(timeRemaining && timeRemaining > 0)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', (e.target as HTMLInputElement).checked)}
                                        disabled={Boolean(timeRemaining && timeRemaining > 0)}
                                        className="h-4 w-4 rounded border-gray-300 text-[#1A3A6C] focus:ring-[#1A3A6C]"
                                    />
                                    <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                                        {t('remember_me')}
                                    </label>
                                </div>

                                {canResetPassword && (
                                    <Link href={route('password.request')} className="text-sm font-medium text-[#1A3A6C] hover:text-[#2C5EA0]">
                                        {t('forgot_password')}
                                    </Link>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing || Boolean(timeRemaining && timeRemaining > 0)}
                                className="flex w-full justify-center rounded-lg border border-transparent bg-[#1A3A6C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2C5EA0] focus:ring-2 focus:ring-[#1A3A6C] focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? (
                                    <div className="flex items-center">
                                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                                        {t('signing_in')}
                                    </div>
                                ) : (
                                    t('sign_in')
                                )}
                            </button>
                        </form>

                        {/* Register Link */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                {t('dont_have_account')}{' '}
                                <Link href={route('register')} className="font-semibold text-[#1A3A6C] transition-colors hover:text-[#2C5EA0]">
                                    {t('create_account')}
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center">
                        <p className="text-sm text-blue-100">© 2025 Ne ka Seben. {t('all_rights_reserved')}</p>
                    </div>
                </div>
            </div>
        </>
    );
}
