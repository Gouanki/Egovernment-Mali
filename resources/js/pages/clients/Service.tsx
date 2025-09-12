import HeroHome from '@/components/clients/home/HeroHome';
import ListOfServices from '@/components/clients/service/ListOfServices';
import ServiceModal from '@/components/clients/ServiceModal';
import { Head, usePage } from '@inertiajs/react';

import { useState } from 'react';
import HeroSection from './Layout/HeroSection';
import Layout from './Layout/Layout';

function Service() {
    // Modal State
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedService, setSelectedService] = useState<any>(null);
    const { services, serviceCategories } = usePage().props as any;

    return (
        <>
            <Head title="Services" />
            <Layout>
                <HeroSection>
                    <HeroHome />
                </HeroSection>
                <ListOfServices
                    services={services}
                    serviceCategories={serviceCategories}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    selectedService={selectedService}
                    setSelectedService={setSelectedService}
                />
                <ServiceModal
                    service={selectedService}
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setSelectedService(null);
                    }}
                />
            </Layout>
        </>
    );
}

export default Service;
