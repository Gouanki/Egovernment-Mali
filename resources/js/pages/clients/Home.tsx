import HeroHome from '@/components/clients/home/HeroHome';
import LatestUpdate from '@/components/clients/home/LatestUpdate';
import Services from '@/components/clients/home/Services';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Feature from './Layout/Feature';
import HeroSection from './Layout/HeroSection';
import Layout from './Layout/Layout';

function Home() {
    const { t } = useTranslation();
    return (
        <>
            <Head title={t('home')} />
            <Layout>
                <HeroSection>
                    <HeroHome />
                </HeroSection>
                <Feature />
                <Services />
                <LatestUpdate />
            </Layout>
        </>
    );
}

export default Home;
