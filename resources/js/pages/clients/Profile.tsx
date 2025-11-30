import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from './Layout/Layout';

export default function Profile() {
    const { t } = useTranslation();
    const { user, flash } = usePage().props as any;

    const {
        data: profileData,
        setData: setProfileData,
        put: updateProfile,
        processing: profileProcessing,
        errors: profileErrors,
    } = useForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        date_of_birth: user.date_of_birth || '',
        gender: user.gender || '',
        national_id: user.national_id || '',
    });

    const {
        data: passwordData,
        setData: setPasswordData,
        put: updatePassword,
        processing: passwordProcessing,
        errors: passwordErrors,
        reset: resetPassword,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleProfileSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        updateProfile('/client/profile', {
            preserveScroll: true,
            onSuccess: () => {
                // Handle success
            },
        });
    };

    const handlePasswordSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        updatePassword('/client/profile/password', {
            preserveScroll: true,
            onSuccess: () => {
                resetPassword();
            },
        });
    };

    return (
        <>
            <Head title="Profile - Ne ka Seben" />

            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-4xl">
                        <div className="mb-12 text-center">
                            <h1 className="mb-4 text-4xl font-bold text-gray-900">{t('my_profile', 'My Profile')}</h1>
                            <p className="text-xl text-gray-600">{t('manage_personal_information', 'Manage your personal information')}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            {/* Profile Information */}
                            <div className="lg:col-span-2">
                                <div className="rounded-lg bg-white p-6 shadow-lg">
                                    <h2 className="mb-6 text-2xl font-semibold text-gray-900">{t('personal_information', 'Personal Information')}</h2>

                                    {flash?.success && (
                                        <div className="mb-4 rounded border border-green-400 bg-green-100 p-4 text-green-700">{flash.success}</div>
                                    )}

                                    <form onSubmit={handleProfileSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    {t('full_name', 'Full Name')} *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={profileData.name}
                                                    onChange={(e) => setProfileData('name', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                    required
                                                />
                                                {profileErrors.name && <p className="mt-1 text-sm text-red-600">{profileErrors.name}</p>}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">{t('email', 'Email')} *</label>
                                                <input
                                                    type="email"
                                                    value={profileData.email}
                                                    onChange={(e) => setProfileData('email', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                    required
                                                />
                                                {profileErrors.email && <p className="mt-1 text-sm text-red-600">{profileErrors.email}</p>}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">{t('phone', 'Phone')}</label>
                                                <input
                                                    type="tel"
                                                    value={profileData.phone}
                                                    onChange={(e) => setProfileData('phone', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                />
                                                {profileErrors.phone && <p className="mt-1 text-sm text-red-600">{profileErrors.phone}</p>}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    {t('date_of_birth', 'Date of Birth')}
                                                </label>
                                                <input
                                                    type="date"
                                                    value={profileData.date_of_birth}
                                                    onChange={(e) => setProfileData('date_of_birth', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                />
                                                {profileErrors.date_of_birth && (
                                                    <p className="mt-1 text-sm text-red-600">{profileErrors.date_of_birth}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">{t('gender', 'Gender')}</label>
                                                <select
                                                    value={profileData.gender}
                                                    onChange={(e) => setProfileData('gender', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                >
                                                    <option value="">{t('select_gender', 'Select Gender')}</option>
                                                    <option value="male">{t('male', 'Male')}</option>
                                                    <option value="female">{t('female', 'Female')}</option>
                                                    <option value="other">{t('other', 'Other')}</option>
                                                </select>
                                                {profileErrors.gender && <p className="mt-1 text-sm text-red-600">{profileErrors.gender}</p>}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    {t('national_id', 'National ID')}
                                                </label>
                                                <input
                                                    type="text"
                                                    value={profileData.national_id}
                                                    onChange={(e) => setProfileData('national_id', e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                />
                                                {profileErrors.national_id && (
                                                    <p className="mt-1 text-sm text-red-600">{profileErrors.national_id}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">{t('address', 'Address')}</label>
                                            <textarea
                                                value={profileData.address}
                                                onChange={(e) => setProfileData('address', e.target.value)}
                                                rows={3}
                                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                            />
                                            {profileErrors.address && <p className="mt-1 text-sm text-red-600">{profileErrors.address}</p>}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={profileProcessing}
                                            className="w-full rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {profileProcessing ? t('updating', 'Updating...') : t('update_profile', 'Update Profile')}
                                        </button>
                                    </form>
                                </div>
                            </div>

                            {/* Password Change */}
                            <div className="lg:col-span-1">
                                <div className="rounded-lg bg-white p-6 shadow-lg">
                                    <h2 className="mb-6 text-2xl font-semibold text-gray-900">{t('change_password', 'Change Password')}</h2>

                                    <form onSubmit={handlePasswordSubmit} className="space-y-4">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                {t('current_password', 'Current Password')} *
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.current_password}
                                                onChange={(e) => setPasswordData('current_password', e.target.value)}
                                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                required
                                            />
                                            {passwordErrors.current_password && (
                                                <p className="mt-1 text-sm text-red-600">{passwordErrors.current_password}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                {t('new_password', 'New Password')} *
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.password}
                                                onChange={(e) => setPasswordData('password', e.target.value)}
                                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                required
                                            />
                                            {passwordErrors.password && <p className="mt-1 text-sm text-red-600">{passwordErrors.password}</p>}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                {t('confirm_password', 'Confirm Password')} *
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.password_confirmation}
                                                onChange={(e) => setPasswordData('password_confirmation', e.target.value)}
                                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
                                                required
                                            />
                                            {passwordErrors.password_confirmation && (
                                                <p className="mt-1 text-sm text-red-600">{passwordErrors.password_confirmation}</p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={passwordProcessing}
                                            className="w-full rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {passwordProcessing ? t('updating', 'Updating...') : t('update_password', 'Update Password')}
                                        </button>
                                    </form>
                                </div>

                                {/* Account Information */}
                                <div className="mt-6 rounded-lg bg-white p-6 shadow-lg">
                                    <h2 className="mb-6 text-2xl font-semibold text-gray-900">{t('account_info', 'Account Information')}</h2>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">{t('account_type', 'Account Type')}</label>
                                            <p className="text-gray-900 capitalize">{user.role}</p>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">{t('member_since', 'Member Since')}</label>
                                            <p className="text-gray-900">{new Date(user.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Layout>
        </>
    );
}
