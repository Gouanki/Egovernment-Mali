import { useTranslation } from 'react-i18next';

const LatestUpdate = () => {
    const { t } = useTranslation();
    const newsUpdates = [
        {
            title: t('new_digital_services_launch'),
            date: '2024-01-15',
            category: t('announcement'),
        },
        {
            title: t('tax_filing_deadline_extended'),
            date: '2024-01-10',
            category: t('tax'),
        },
        {
            title: t('covid_19_healthcare_updates'),
            date: '2024-01-05',
            category: t('healthcare'),
        },
    ];

    return (
        <section className="bg-white px-6 py-16">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-12 text-3xl font-bold text-[#1A3A6C]">{t('latest_updates')}</h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {newsUpdates.map((news, index) => (
                        <div
                            key={index}
                            className="group rounded-lg border border-gray-200 p-6 transition-all duration-300 hover:bg-[#1A3A6C] hover:shadow-lg"
                        >
                            <span className="mb-4 inline-block rounded-full bg-[#2C5EA0]/10 px-3 py-1 text-sm text-[#2C5EA0] group-hover:bg-white/10 group-hover:text-white">
                                {news.category}
                            </span>
                            <h3 className="mb-2 text-xl font-semibold text-gray-600 group-hover:text-white">{news.title}</h3>
                            <p className="text-gray-500 group-hover:text-gray-200">{new Date(news.date).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestUpdate;
