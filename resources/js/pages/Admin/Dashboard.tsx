import DashboardContent from '@/components/Admin/dashboard/DashboardContent';
import { Head, usePage } from '@inertiajs/react';
import Layout from './Layout/Layout';
import { DashboardHeading } from './Layout/TableHeadings/DashboardHeading';

export default function Dashboard() {
    // Global admin CSS
    // useCss(['/admin/assets/css/codebase.min.css']);

    const {
        applicationStats,
        recentApplications,
        systemStats,
        statusChart,
        applicationsOverTime,
        officerWorkload,
        institutionStats,
        agentStats,
        userRole,
        permissions,
    } = usePage().props as any;

    return (
        <>
            <Head title="Dashboard" />
            <Layout>
                <main id="main-container">
                    {/* Page Content */}
                    <div className="content">
                        <DashboardHeading />
                        <DashboardContent
                            applicationStats={applicationStats}
                            recentApplications={recentApplications}
                            systemStats={systemStats}
                            statusChart={statusChart}
                            applicationsOverTime={applicationsOverTime}
                            officerWorkload={officerWorkload}
                            institutionStats={institutionStats}
                            agentStats={agentStats}
                            userRole={userRole}
                            permissions={permissions}
                        />
                    </div>
                    {/* End Page Content */}
                </main>
            </Layout>
        </>
    );
}
