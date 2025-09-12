import Form from '@/components/clients/formComponemt/Form';
import HeroForm from '@/components/clients/formComponemt/HeroForm';
import { Head, usePage } from '@inertiajs/react';
import HeroSection from './Layout/HeroSection';
import Layout from './Layout/Layout';

export default function FormStepper() {
    const { service } = usePage().props as any;

    return (
        <>
            <Head title={`${service?.title || 'Service'} Application`} />
            <Layout>
                <HeroSection>
                    <HeroForm service={service} />
                </HeroSection>
                <Form service={service} />
            </Layout>
        </>
    );
}
