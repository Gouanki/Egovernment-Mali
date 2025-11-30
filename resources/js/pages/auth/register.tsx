import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCalendar, FiEye, FiEyeOff, FiLock, FiMail, FiMapPin, FiPhone, FiUser, FiUsers } from 'react-icons/fi';

export default function Register() {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        address: '',
        date_of_birth: '',
        gender: '',
        national_id: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <>
            <Head title="Register - Ne ka Seben" />

            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#1A3A6C] to-[#2C5EA0] px-4 py-8">
                <div className="w-full max-w-lg space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <div className="mb-6 flex justify-center">
                            <img
                                src="/clients/images/Mali.svg"
                                alt="Government Logo"
                                className="h-16 w-16 rounded-full border-4 border-white shadow-lg"
                            />
                        </div>
                        <h2 className="mb-2 text-3xl font-bold text-white">{t('create_account')}</h2>
                        <p className="text-blue-100">{t('join_our_platform')}</p>
                    </div>

                    {/* Registration Form */}
                    <div className="rounded-2xl bg-white p-8 shadow-2xl">
                        <form onSubmit={submit} className="space-y-6">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('full_name')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiUser className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('enter_full_name')}
                                        autoComplete="name"
                                        autoFocus
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('email_address')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiMail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('enter_email')}
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            {/* Phone Field */}
                            <div>
                                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('phone_number')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiPhone className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="phone"
                                        type="tel"
                                        name="phone"
                                        value={data.phone}
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('enter_phone')}
                                        autoComplete="tel"
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                            </div>

                            {/* Address Field */}
                            <div>
                                <label htmlFor="address" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('address')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiMapPin className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="address"
                                        name="address"
                                        value={data.address}
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('enter_address')}
                                        autoComplete="address"
                                        onChange={(e) => setData('address', e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                            </div>

                            {/* Date of Birth & Gender Row */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <label htmlFor="date_of_birth" className="mb-2 block text-sm font-semibold text-gray-700">
                                        {t('date_of_birth')}
                                    </label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <FiCalendar className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            id="date_of_birth"
                                            type="date"
                                            name="date_of_birth"
                                            value={data.date_of_birth}
                                            className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                            onChange={(e) => setData('date_of_birth', e.target.value)}
                                            required
                                        />
                                    </div>
                                    {errors.date_of_birth && <p className="mt-1 text-sm text-red-600">{errors.date_of_birth}</p>}
                                </div>

                                <div>
                                    <label htmlFor="gender" className="mb-2 block text-sm font-semibold text-gray-700">
                                        {t('gender')}
                                    </label>
                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                            <FiUsers className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <select
                                            id="gender"
                                            name="gender"
                                            value={data.gender}
                                            className="block w-full rounded-lg border border-gray-300 py-3 pr-3 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                            onChange={(e) => setData('gender', e.target.value)}
                                            required
                                        >
                                            <option value="">{t('select_gender')}</option>
                                            <option value="male">{t('male')}</option>
                                            <option value="female">{t('female')}</option>
                                        </select>
                                    </div>
                                    {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
                                </div>
                            </div>

                            {/* National ID Field */}
                            <div>
                                <label htmlFor="national_id" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('national_id')}
                                </label>
                                <input
                                    id="national_id"
                                    name="national_id"
                                    value={data.national_id}
                                    className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                    placeholder={t('enter_national_id')}
                                    autoComplete="off"
                                    onChange={(e) => setData('national_id', e.target.value)}
                                    required
                                />
                                {errors.national_id && <p className="mt-1 text-sm text-red-600">{errors.national_id}</p>}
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
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-10 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('enter_password')}
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password', e.target.value)}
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

                            {/* Confirm Password Field */}
                            <div>
                                <label htmlFor="password_confirmation" className="mb-2 block text-sm font-semibold text-gray-700">
                                    {t('confirm_password')}
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password_confirmation"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        className="block w-full rounded-lg border border-gray-300 py-3 pr-10 pl-10 text-gray-900 transition-colors focus:border-transparent focus:ring-2 focus:ring-[#1A3A6C]"
                                        placeholder={t('confirm_password')}
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? (
                                            <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>
                                {errors.password_confirmation && <p className="mt-1 text-sm text-red-600">{errors.password_confirmation}</p>}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex w-full justify-center rounded-lg border border-transparent bg-[#1A3A6C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2C5EA0] focus:ring-2 focus:ring-[#1A3A6C] focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? (
                                    <div className="flex items-center">
                                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                                        {t('creating_account')}
                                    </div>
                                ) : (
                                    t('create_account')
                                )}
                            </button>
                        </form>

                        {/* Login Link */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                {t('already_have_account')}{' '}
                                <Link href={route('login')} className="font-semibold text-[#1A3A6C] transition-colors hover:text-[#2C5EA0]">
                                    {t('sign_in')}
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
