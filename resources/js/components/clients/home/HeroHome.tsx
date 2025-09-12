import { useTranslation } from 'react-i18next';

export default function HeroHome() {
    const { t } = useTranslation();
    return (
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
            <h1 className="mb-4 text-4xl leading-tight font-bold md:mb-6 md:text-4xl">{t('hero_title')}</h1>
            <p className="mx-auto mb-12 max-w-3xl text-xl text-[#E0E4E8] md:text-xl">{t('hero_description')}</p>
            <div className="flex items-center justify-center space-y-0 space-x-6">
                <button className="hover:bg-opacity-90 w-full transform rounded-lg bg-[#2C5EA0] px-7 py-2 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl md:w-auto md:px-10 md:py-2">
                    {t('get_started')}
                </button>
                <button className="w-full transform rounded-lg bg-white px-7 py-2 text-lg font-semibold text-[#1A3A6C] shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-[#E0E4E8] hover:shadow-xl md:w-auto md:px-10 md:py-2">
                    {t('learn_more')}
                </button>
            </div>
        </div>
    );
}
