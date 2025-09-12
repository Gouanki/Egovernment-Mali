import DashboardContent from '@/components/Admin/dashboard/DashboardContent';
import useCss from '@/hooks/useCss';
import { Head } from '@inertiajs/react';
import Layout from './Layout/Layout';

export default function Dashboard() {
    // Global admin CSS
    useCss(['/admin/assets/css/codebase.min.css']);

    return (
        <>
            <Head title="Dashboard" />
            <Layout>
                <main id="main-container">
                    {/* Page Content */}
                    <div className="content">
                        {/* <TableHeading /> */}
                        <DashboardContent />
                    </div>
                    {/* End Page Content */}
                </main>
            </Layout>
        </>
    );
}
