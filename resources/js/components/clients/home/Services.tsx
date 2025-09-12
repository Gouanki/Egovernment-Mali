import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Services = () => {
    const { t } = useTranslation();
    const { serviceCategories } = usePage().props as any;
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const threshold = 15; // Adjust this value for tilt sensitivity
    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();

        const x = (e.clientX - left) / width - 0.5;

        const y = (e.clientY - top) / height - 0.5;

        setTilt({ x: y * -threshold, y: x * threshold });
    };

    return (
        <section className="bg-gray-50 px-6 py-20">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-16 text-center text-4xl font-bold text-[#1A3A6C] md:text-5xl">{t('government_services')}</h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {serviceCategories && serviceCategories.length > 0 ? (
                        serviceCategories.map((category: any, index: number) => (
                            <div
                                key={category.id}
                                className="group cursor-pointer rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-800 hover:to-cyan-600 hover:text-white hover:shadow-lg"
                                onMouseMove={handleMove}
                                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                                style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
                            >
                                <div className="mb-4 text-4xl">
                                    {category.photo ? (
                                        <img
                                            src={`/storage/${category.photo}`}
                                            alt={category.name}
                                            className="mx-auto h-16 w-16 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-gray-200 text-2xl">📁</div>
                                    )}
                                </div>
                                <h3 className="mb-2 text-xl font-semibold text-[#1A3A6C] group-hover:text-white">{category.name}</h3>
                                <p className="mb-4 text-sm text-gray-600 group-hover:text-gray-200">{category.description || t('no_description')}</p>
                                <button className="font-medium text-[#2C5EA0] transition-colors duration-200 group-hover:text-white">
                                    {t('learn_more')} →
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-8 text-center">
                            <p className="text-gray-500">{t('no_service_categories')}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Services;
