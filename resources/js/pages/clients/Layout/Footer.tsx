import { useTranslation } from 'react-i18next';

function Footer() {
    const { t } = useTranslation();
    return (
        <footer className="bg-[#1A3A6C] py-16 text-white">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">{t('about')}</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('about')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('leadership')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('careers')}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">{t('services')}</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('all_services')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('digital_id')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('healthcare')}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">{t('support')}</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('help_center')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('contact_us')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('faqs')}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">{t('connect')}</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('twitter')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('facebook')}
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#E0E4E8]">
                                    {t('linkedin')}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/20 pt-8 text-center">
                    <p>{t('copyright')}</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
