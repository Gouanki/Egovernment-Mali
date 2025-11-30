import { Link, usePage } from '@inertiajs/react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiGlobe, FiLogOut, FiMenu, FiSearch, FiUser } from 'react-icons/fi';
import ServiceSearchModal from '../../../components/clients/ServiceSearchModal';

function Navbar() {
    const { t, i18n } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const page = usePage();
    const currentUrl = page.url || page.props.url || window.location.pathname;
    const { auth } = page.props as any;
    const isAuthenticated = auth?.user;
    const navItems = [
        {
            name: t('home'),
            link: '/',
        },
        {
            name: t('services'),
            link: '/services',
        },
        {
            name: t('about'),
            link: '/about',
        },
    ];
    const languages = [
        { code: 'en', name: t('english') },
        { code: 'fr', name: t('french') },
    ];
    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedLang = e.target.value;
        i18n.changeLanguage(selectedLang);
    };
    return (
        <nav className="fixed top-0 z-50 w-full bg-[#1A3A6C] px-6 py-4 text-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
                <div className="flex items-center space-x-2">
                    <img
                        src="/clients/images/Mali.svg"
                        alt="Government Logo"
                        className="h-12 w-12 rounded-full border-2 border-white object-contain"
                    />
                    <span className="hidden text-xl font-semibold md:block">Ne ka Seben</span>
                </div>

                <div className="hidden items-center space-x-8 md:flex">
                    {navItems.map((item) => (
                        <Link
                            href={item.link || '#'}
                            className={`hover:bg-opacity-90 rounded-md px-3 py-2 transition-colors duration-200 ${currentUrl === item.link ? 'bg-[#2C5EA0]' : ''}`}
                            key={item.name}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <select
                            value={i18n.language}
                            onChange={handleLanguageChange}
                            className="cursor-pointer appearance-none rounded-lg border border-white/20 bg-white/10 px-4 py-2 pr-8 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 focus:ring-2 focus:ring-white/50 focus:outline-none"
                        >
                            {languages.map((lang) => (
                                <option key={lang.code} value={lang.code} className="bg-white text-black">
                                    {lang.name}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <FiGlobe className="h-4 w-4 text-white/80" />
                        </div>
                    </div>

                    <button
                        onClick={() => setIsSearchModalOpen(true)}
                        className="rounded-full p-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                        title="Search Services"
                    >
                        <FiSearch className="h-5 w-5" />
                    </button>

                    <div className="hidden items-center space-x-2 md:flex">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    href="/client/dashboard"
                                    className="hover:bg-opacity-90 rounded-md px-4 py-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                                >
                                    {t('dashboard')}
                                </Link>

                                <div className="relative">
                                    <Link
                                        href="/client/profile"
                                        className="hover:bg-opacity-90 flex items-center space-x-2 rounded-md px-4 py-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                                    >
                                        <FiUser className="h-5 w-5" />
                                        <span>{auth.user.name}</span>
                                    </Link>
                                </div>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="hover:bg-opacity-90 flex items-center space-x-2 rounded-md px-4 py-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                                >
                                    <FiLogOut className="h-5 w-5" />
                                    <span>{t('logout')}</span>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="hover:bg-opacity-90 rounded-md px-4 py-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                                >
                                    {t('login')}
                                </Link>
                                <Link
                                    href="/register"
                                    className="hover:bg-opacity-90 rounded-md bg-[#2C5EA0] px-4 py-2 transition-colors duration-200"
                                >
                                    {t('register')}
                                </Link>
                            </>
                        )}
                    </div>

                    <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <FiMenu className="h-6 w-6" />
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="mt-4 space-y-2 px-4 py-2 md:hidden">
                    {navItems.map((item) => (
                        <Link
                            href={item.link ?? '#'}
                            key={item.name}
                            className="block w-full rounded-md px-4 py-2 text-left transition-colors duration-200 hover:bg-[#2C5EA0]"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="flex w-full flex-col space-y-2">
                        <Link
                            href={route('login')}
                            className="hover:bg-opacity-90 flex w-full items-center justify-center space-x-2 rounded-md px-4 py-2 transition-colors duration-200 hover:bg-[#2C5EA0]"
                        >
                            <FiUser className="h-5 w-5" />
                            <span>{t('login')}</span>
                        </Link>
                        <Link
                            href="/register"
                            className="hover:bg-opacity-90 flex w-full items-center justify-center space-x-2 rounded-md bg-[#2C5EA0] px-4 py-2 transition-colors duration-200"
                        >
                            <span>{t('register')}</span>
                        </Link>
                    </div>
                </div>
            )}

            {/* Service Search Modal */}
            <ServiceSearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
        </nav>
    );
}

export default Navbar;
