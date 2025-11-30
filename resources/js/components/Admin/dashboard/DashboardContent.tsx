import { Link } from '@inertiajs/react';

interface DashboardContentProps {
    applicationStats?: {
        total: number;
        pending: number;
        in_review: number;
        approved: number;
        rejected: number;
        completed: number;
        cancelled: number;
        unassigned: number;
        overdue: number;
        this_month: number;
        last_month: number;
    };
    recentApplications?: any[];
    systemStats?: {
        total_users: number;
        total_applications: number;
        total_services: number;
        total_institutions: number;
        active_officers: number;
    };
    statusChart?: any[];
    applicationsOverTime?: any[];
    officerWorkload?: any[];
    institutionStats?: any;
    agentStats?: any;
    recentUsers?: any[];
    userRole?: string;
    permissions?: any;
}

export default function DashboardContent({
    applicationStats,
    recentApplications,
    systemStats,
    statusChart,
    applicationsOverTime,
    officerWorkload,
    institutionStats,
    agentStats,
    recentUsers,
    userRole,
    permissions,
}: DashboardContentProps) {
    // Admin Dashboard
    if (userRole === 'admin') {
        return (
            <AdminDashboard
                applicationStats={applicationStats}
                recentApplications={recentApplications}
                systemStats={systemStats}
                statusChart={statusChart}
                applicationsOverTime={applicationsOverTime}
                officerWorkload={officerWorkload}
            />
        );
    }

    // Officer Dashboard
    if (userRole === 'officer') {
        return (
            <OfficerDashboard
                applicationStats={applicationStats}
                recentApplications={recentApplications}
                institutionStats={institutionStats}
                officerWorkload={officerWorkload}
            />
        );
    }

    // Manager Dashboard
    if (userRole === 'manager') {
        return (
            <ManagerDashboard
                applicationStats={applicationStats}
                recentApplications={recentApplications}
                institutionStats={institutionStats}
                officerWorkload={officerWorkload}
                recentUsers={recentUsers}
            />
        );
    }

    // Agent Dashboard
    if (userRole === 'agent') {
        return <AgentDashboard recentApplications={recentApplications} agentStats={agentStats} />;
    }

    // Default/Limited Dashboard
    return <LimitedDashboard />;
}

// Admin Dashboard Component
function AdminDashboard({ applicationStats, recentApplications, systemStats, statusChart, applicationsOverTime, officerWorkload }: any) {
    return (
        <>
            {/* Application Statistics Cards */}
            <div className="row">
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-file-alt fa-2x text-primary"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.total || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Total Applications</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=pending">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-clock fa-2x text-warning"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.pending || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Pending</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=in_review">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-search fa-2x text-info"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.in_review || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">In Review</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=approved">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-check fa-2x text-success"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.approved || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Approved</div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
            {/* System Statistics and Recent Applications */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">System Overview</h3>
                        </div>
                        <div className="block-content">
                            <div className="row items-push text-center">
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-primary">{systemStats?.total_users || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Total Users</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-info">{systemStats?.total_services || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Services</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-success">{systemStats?.total_institutions || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Institutions</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-warning">{systemStats?.active_officers || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Active Officers</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Recent Applications</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {recentApplications && recentApplications.length > 0 ? (
                                    recentApplications.slice(0, 5).map((app: any) => (
                                        <Link
                                            key={app.id}
                                            href={`/admin/applications/${app.id}`}
                                            className="list-group-item list-group-item-action px-0"
                                        >
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{app.application_number}</div>
                                                    <div className="fs-sm text-muted">{app.service?.title}</div>
                                                    <div className="fs-sm text-muted">{app.applicant?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <span
                                                        className={`badge ${app.status === 'pending' ? 'badge-warning' : app.status === 'in_review' ? 'badge-info' : app.status === 'approved' ? 'badge-success' : 'badge-secondary'}`}
                                                    >
                                                        {app.status.replace('_', ' ')}
                                                    </span>
                                                    <div className="fs-sm mt-1 text-muted">{new Date(app.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No recent applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Application Trends and Officer Workload */}
            <div className="row">
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fa-calendar fa-4x text-info"></i>
                                </div>
                                <div className="fs-4 fw-semibold">{applicationStats?.this_month || 0}</div>
                                <div className="text-muted">Applications This Month</div>
                                <div className="pt-3">
                                    <div
                                        className={`fw-semibold ${applicationStats?.this_month > applicationStats?.last_month ? 'text-success' : 'text-danger'}`}
                                    >
                                        <i
                                            className={`fa fa-caret-${applicationStats?.this_month > applicationStats?.last_month ? 'up' : 'down'}`}
                                        ></i>
                                        {applicationStats?.last_month
                                            ? Math.abs(
                                                  ((applicationStats.this_month - applicationStats.last_month) / applicationStats.last_month) * 100,
                                              ).toFixed(1)
                                            : 0}
                                        %{applicationStats?.this_month > applicationStats?.last_month ? ' increase' : ' decrease'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fa-exclamation-triangle fa-4x text-danger"></i>
                                </div>
                                <div className="fs-4 fw-semibold">{applicationStats?.overdue || 0}</div>
                                <div className="text-muted">Overdue Applications</div>
                                <div className="pt-3">
                                    <Link className="btn btn-warning btn-sm" href="/admin/applications?status=overdue">
                                        <i className="fa fa-clock me-1"></i> Review
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-3 text-center">
                                <div className="mb-3">
                                    <i className="fa fa-user-check fa-4x text-warning"></i>
                                </div>
                                <div className="fs-4 fw-semibold">{applicationStats?.unassigned || 0}</div>
                                <div className="text-muted">Unassigned Applications</div>
                                <div className="pt-3">
                                    <Link className="btn btn-info btn-sm" href="/admin/applications?assigned_to=unassigned">
                                        <i className="fa fa-user-plus me-1"></i> Assign
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Officer Workload and Quick Actions */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Officer Workload</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {officerWorkload && officerWorkload.length > 0 ? (
                                    officerWorkload.slice(0, 5).map((officer: any) => (
                                        <div key={officer.id} className="list-group-item px-0">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{officer.name}</div>
                                                    <div className="fs-sm text-muted">{officer.institution?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <div className="fs-5 fw-semibold text-primary">{officer.assigned_applications_count}</div>
                                                    <div className="fs-sm text-muted">pending apps</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-users fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No officers with pending applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Quick Actions</h3>
                        </div>
                        <div className="block-content">
                            <div className="row g-3">
                                <div className="col-6">
                                    <Link href="/admin/applications" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-list fa-2x mb-2"></i>
                                        <div className="fw-semibold">View Applications</div>
                                    </Link>
                                </div>
                                <div className="col-6">
                                    <Link href="/admin/users" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-user fa-2x mb-2"></i>
                                        <div className="fw-semibold">Manage Users</div>
                                    </Link>
                                </div>
                                <div className="col-6">
                                    <Link href="/admin/services" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-briefcase fa-2x mb-2"></i>
                                        <div className="fw-semibold">Manage Services</div>
                                    </Link>
                                </div>
                                <div className="col-6">
                                    <Link href="/admin/institutions" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-home fa-2x mb-2"></i>
                                        <div className="fw-semibold">Institutions</div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Officer Dashboard Component
function OfficerDashboard({ applicationStats, recentApplications, institutionStats, officerWorkload }: any) {
    return (
        <>
            {/* Officer-specific Statistics Cards */}
            <div className="row">
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-file-alt fa-2x text-primary"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.total || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">My Applications</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=pending">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-clock fa-2x text-warning"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.pending || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Pending</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=in_review">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-search fa-2x text-info"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.in_review || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">In Review</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=approved">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-check fa-2x text-success"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.approved || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Approved</div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Institution Overview and Recent Applications */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Institution Overview</h3>
                        </div>
                        <div className="block-content">
                            <div className="row items-push text-center">
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-primary">{institutionStats?.my_institution?.name || 'N/A'}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Institution</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-info">{institutionStats?.total_applications || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Total Apps</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-warning">{institutionStats?.pending_applications || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Pending</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-success">{institutionStats?.my_assigned_applications || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">My Assignments</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">My Recent Applications</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {recentApplications && recentApplications.length > 0 ? (
                                    recentApplications.slice(0, 5).map((app: any) => (
                                        <Link
                                            key={app.id}
                                            href={`/admin/applications/${app.id}`}
                                            className="list-group-item list-group-item-action px-0"
                                        >
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{app.application_number}</div>
                                                    <div className="fs-sm text-muted">{app.service?.title}</div>
                                                    <div className="fs-sm text-muted">{app.applicant?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <span
                                                        className={`badge ${app.status === 'pending' ? 'badge-warning' : app.status === 'in_review' ? 'badge-info' : app.status === 'approved' ? 'badge-success' : 'badge-secondary'}`}
                                                    >
                                                        {app.status.replace('_', ' ')}
                                                    </span>
                                                    <div className="fs-sm mt-1 text-muted">{new Date(app.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No recent applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Officer Workload and Quick Actions */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Institution Officer Workload</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {officerWorkload && officerWorkload.length > 0 ? (
                                    officerWorkload.slice(0, 5).map((officer: any) => (
                                        <div key={officer.id} className="list-group-item px-0">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{officer.name}</div>
                                                    <div className="fs-sm text-muted">{officer.institution?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <div className="fs-5 fw-semibold text-primary">{officer.assigned_applications_count}</div>
                                                    <div className="fs-sm text-muted">pending apps</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-users fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No officers with pending applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Quick Actions</h3>
                        </div>
                        <div className="block-content">
                            <div className="row g-3">
                                <div className="col-6">
                                    <Link href="/admin/applications" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-list fa-2x mb-2"></i>
                                        <div className="fw-semibold">My Applications</div>
                                    </Link>
                                </div>
                                <div className="col-6">
                                    <Link href="/admin/workflows" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-directions fa-2x mb-2"></i>
                                        <div className="fw-semibold">Workflow</div>
                                    </Link>
                                </div>
                                <div className="col-12">
                                    <div className="py-3 text-center">
                                        <div className="fs-4 fw-semibold text-info">{institutionStats?.my_pending_applications || 0}</div>
                                        <div className="text-muted">Applications requiring my attention</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Manager Dashboard Component
function ManagerDashboard({ applicationStats, recentApplications, institutionStats, officerWorkload, recentUsers }: any) {
    return (
        <>
            {/* Manager-specific Statistics Cards */}
            <div className="row">
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-file-alt fa-2x text-primary"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.total || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Institution Apps</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/users">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-users fa-2x text-info"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{institutionStats?.total_users || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Total Users</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=pending">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-clock fa-2x text-warning"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.pending || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Pending</div>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-xl-3 col-6">
                    <Link className="block-rounded block-link-shadow block text-end" href="/admin/applications?status=approved">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-check fa-2x text-success"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{applicationStats?.approved || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Approved</div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Institution Overview and Recent Applications */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Institution Overview</h3>
                        </div>
                        <div className="block-content">
                            <div className="row items-push text-center">
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-primary">{institutionStats?.my_institution?.name || 'N/A'}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Institution</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-info">{institutionStats?.officers_count || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Officers</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-warning">{institutionStats?.agents_count || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Agents</div>
                                </div>
                                <div className="col-6">
                                    <div className="fs-2 fw-semibold text-success">{institutionStats?.citizens_count || 0}</div>
                                    <div className="fs-sm fw-semibold text-uppercase text-muted">Citizens</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Recent Applications</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {recentApplications && recentApplications.length > 0 ? (
                                    recentApplications.slice(0, 5).map((app: any) => (
                                        <Link
                                            key={app.id}
                                            href={`/admin/applications/${app.id}`}
                                            className="list-group-item list-group-item-action px-0"
                                        >
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{app.application_number}</div>
                                                    <div className="fs-sm text-muted">{app.service?.title}</div>
                                                    <div className="fs-sm text-muted">{app.applicant?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <span
                                                        className={`badge ${app.status === 'pending' ? 'badge-warning' : app.status === 'in_review' ? 'badge-info' : app.status === 'approved' ? 'badge-success' : 'badge-secondary'}`}
                                                    >
                                                        {app.status.replace('_', ' ')}
                                                    </span>
                                                    <div className="fs-sm mt-1 text-muted">{new Date(app.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No recent applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Users and Officer Workload */}
            <div className="row">
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Recent Users</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {recentUsers && recentUsers.length > 0 ? (
                                    recentUsers.slice(0, 5).map((user: any) => (
                                        <div key={user.id} className="list-group-item px-0">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{user.name}</div>
                                                    <div className="fs-sm text-muted">{user.email}</div>
                                                </div>
                                                <div className="text-end">
                                                    <span
                                                        className={`badge ${user.role === 'citizen' ? 'badge-info' : user.role === 'agent' ? 'badge-warning' : user.role === 'officer' ? 'badge-primary' : 'badge-secondary'}`}
                                                    >
                                                        {user.role}
                                                    </span>
                                                    <div className="fs-sm mt-1 text-muted">{new Date(user.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-users fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No recent users</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Officer Workload</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {officerWorkload && officerWorkload.length > 0 ? (
                                    officerWorkload.slice(0, 5).map((officer: any) => (
                                        <div key={officer.id} className="list-group-item px-0">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{officer.name}</div>
                                                    <div className="fs-sm text-muted">{officer.role}</div>
                                                </div>
                                                <div className="text-end">
                                                    <div className="fs-5 fw-semibold text-primary">{officer.assigned_applications_count}</div>
                                                    <div className="fs-sm text-muted">pending apps</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-users fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No officers with pending applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="row">
                <div className="col-md-12">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Quick Actions</h3>
                        </div>
                        <div className="block-content">
                            <div className="row g-3">
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/applications" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-list fa-2x mb-2"></i>
                                        <div className="fw-semibold">View Applications</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/users" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-user fa-2x mb-2"></i>
                                        <div className="fw-semibold">Manage Users</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/applications?status=pending" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-clock fa-2x mb-2"></i>
                                        <div className="fw-semibold">Pending Apps</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/users/create" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-plus fa-2x mb-2"></i>
                                        <div className="fw-semibold">Add User</div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Agent Dashboard Component
function AgentDashboard({ recentApplications, agentStats }: any) {
    return (
        <>
            {/* Agent-specific Statistics Cards */}
            <div className="row">
                <div className="col-xl-4 col-6">
                    <div className="block-rounded block-link-shadow block text-end">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-tasks fa-2x text-primary"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{agentStats?.assigned_applications || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Assigned Apps</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4 col-6">
                    <div className="block-rounded block-link-shadow block text-end">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-check-circle fa-2x text-success"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{agentStats?.completed_today || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Completed Today</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4 col-6">
                    <div className="block-rounded block-link-shadow block text-end">
                        <div className="block-content block-content-full d-sm-flex justify-content-between align-items-center">
                            <div className="d-none d-sm-block">
                                <i className="fa fa-clock fa-2x text-warning"></i>
                            </div>
                            <div>
                                <div className="fs-3 fw-semibold">{agentStats?.pending_review || 0}</div>
                                <div className="fs-sm fw-semibold text-uppercase text-muted">Pending Review</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* My Applications */}
            <div className="row">
                <div className="col-md-12">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">My Assigned Applications</h3>
                        </div>
                        <div className="block-content">
                            <div className="list-group list-group-flush">
                                {recentApplications && recentApplications.length > 0 ? (
                                    recentApplications.map((app: any) => (
                                        <Link
                                            key={app.id}
                                            href={`/admin/applications/${app.id}`}
                                            className="list-group-item list-group-item-action px-0"
                                        >
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    <div className="fw-semibold">{app.application_number}</div>
                                                    <div className="fs-sm text-muted">{app.service?.title}</div>
                                                    <div className="fs-sm text-muted">{app.applicant?.name}</div>
                                                </div>
                                                <div className="text-end">
                                                    <span
                                                        className={`badge ${app.status === 'pending' ? 'badge-warning' : app.status === 'in_review' ? 'badge-info' : app.status === 'approved' ? 'badge-success' : 'badge-secondary'}`}
                                                    >
                                                        {app.status.replace('_', ' ')}
                                                    </span>
                                                    <div className="fs-sm mt-1 text-muted">{new Date(app.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="py-4 text-center">
                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                        <p className="text-muted">No assigned applications</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="row">
                <div className="col-md-12">
                    <div className="block-rounded block">
                        <div className="block-header">
                            <h3 className="block-title">Quick Actions</h3>
                        </div>
                        <div className="block-content">
                            <div className="row g-3">
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/applications" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-list fa-2x mb-2"></i>
                                        <div className="fw-semibold">View All</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <Link href="/admin/applications?status=pending" className="block-rounded block-link-shadow block p-3 text-center">
                                        <i className="si si-clock fa-2x mb-2"></i>
                                        <div className="fw-semibold">Pending</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <Link
                                        href="/admin/applications?status=in_review"
                                        className="block-rounded block-link-shadow block p-3 text-center"
                                    >
                                        <i className="si si-eye fa-2x mb-2"></i>
                                        <div className="fw-semibold">In Review</div>
                                    </Link>
                                </div>
                                <div className="col-md-3 col-6">
                                    <div className="block-rounded block-link-shadow bg-light block p-3 text-center">
                                        <i className="si si-check fa-2x text-success mb-2"></i>
                                        <div className="fw-semibold text-success">{agentStats?.completed_today || 0}</div>
                                        <div className="fs-sm text-muted">Completed Today</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Limited Dashboard Component
function LimitedDashboard() {
    return (
        <>
            <div className="row">
                <div className="col-md-12">
                    <div className="block-rounded block">
                        <div className="block-content block-content-full">
                            <div className="py-5 text-center">
                                <i className="fa fa-user-shield fa-4x text-info mb-4"></i>
                                <h4>Welcome to the Admin Panel</h4>
                                <p className="text-muted">
                                    Your account has limited administrative access. Please contact your system administrator for additional
                                    permissions.
                                </p>
                                <div className="mt-4">
                                    <Link href="/dashboard" className="btn btn-primary">
                                        <i className="fa fa-home me-1"></i> Go to Citizen Dashboard
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
