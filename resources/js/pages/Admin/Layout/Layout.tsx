import useCss from '@/hooks/useCss';
import useJs from '@/hooks/useJs';
import { Head, usePage } from '@inertiajs/react';
import { ReactNode } from 'react';
import Footer from './Footer';
import HorizontalNavbar from './HorizontalNavbar';
import VerticalNavbar from './VerticalNavbar';

type childrentype = {
    children: ReactNode;
};

export default function Layout({ children }: childrentype) {
    const pageProps = usePage().props as any;
    const { auth, permissions } = pageProps;
    const user = auth?.user;
    useCss([
        '/admin/assets/css/codebase.min.css',
        '/admin/assets/js/plugins/datatables-bs5/css/dataTables.bootstrap5.min.css',
        '/admin/assets/js/plugins/datatables-buttons-bs5/css/buttons.bootstrap5.min.css',
        '/admin/assets/js/plugins/datatables-responsive-bs5/css/responsive.bootstrap5.min.css',
    ]);
    // Global admin JS
    useJs([
        '/admin/assets/js/codebase.app.min.js',
        '/admin/assets/js/plugins/chart.js/chart.umd.js',
        '/admin/assets/js/pages/be_pages_dashboard.min.js',
    ]);

    return (
        <>
            <Head title="Admin Layout" />
            <div id="page-container" className="sidebar-o enable-page-overlay side-scroll page-header-modern main-content-boxed">
                <VerticalNavbar user={user} permissions={permissions} />
                <HorizontalNavbar user={user} />
                {/* Main content */}
                {children}
                {/* End Main content */}

                <Footer />
            </div>
        </>
    );
}
