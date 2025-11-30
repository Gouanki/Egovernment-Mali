import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { ApplicationHeading } from './Layout/TableHeadings/ApplicationHeading';

const Application = () => {
    const { applications, filters, officers, stats } = usePage().props as any;
    const [search, setSearch] = useState<string>(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState<string>(filters?.status || '');
    const [serviceFilter, setServiceFilter] = useState<string>(filters?.service_id || '');
    const [assignedFilter, setAssignedFilter] = useState<string>(filters?.assigned_to || '');
    const [selectedApplications, setSelectedApplications] = useState<number[]>([]);
    const [bulkAction, setBulkAction] = useState<string>('');
    const [showBulkModal, setShowBulkModal] = useState<boolean>(false);
    const SearchRef = useRef<HTMLInputElement>(null);

    const getStatusColor = (status: string) => {
        const colors = {
            pending: 'badge-warning',
            in_review: 'badge-info',
            approved: 'badge-success',
            rejected: 'badge-danger',
            completed: 'badge-success',
            cancelled: 'badge-secondary',
        };
        return colors[status as keyof typeof colors] || 'badge-secondary';
    };

    const getStatusText = (status: string) => {
        const texts = {
            pending: 'Pending',
            in_review: 'In Review',
            approved: 'Approved',
            rejected: 'Rejected',
            completed: 'Completed',
            cancelled: 'Cancelled',
        };
        return texts[status as keyof typeof texts] || status;
    };

    const getWorkflowStatus = (application: any) => {
        // Completed workflow
        if (['approved', 'rejected', 'completed'].includes(application.status)) {
            return { status: 'Completed', color: 'badge-success' };
        }

        // Actively processing in workflow
        if (application.current_workflow_id && ['in_review', 'processing'].includes(application.status)) {
            return { status: 'Processing', color: 'badge-info' };
        }

        // Pending - not yet in workflow
        return { status: 'Pending', color: 'badge-warning' };
    };

    const handleFilterChange = () => {
        const params: any = {};

        if (search) params.search = search;
        if (statusFilter) params.status = statusFilter;
        if (serviceFilter) params.service_id = serviceFilter;
        if (assignedFilter) params.assigned_to = assignedFilter;

        router.get('/admin/applications', params, {
            preserveState: true,
            replace: true,
        });
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedApplications(applications.data.map((app: any) => app.id));
        } else {
            setSelectedApplications([]);
        }
    };

    const handleSelectApplication = (applicationId: number, checked: boolean) => {
        if (checked) {
            setSelectedApplications((prev) => [...prev, applicationId]);
        } else {
            setSelectedApplications((prev) => prev.filter((id) => id !== applicationId));
        }
    };

    const handleBulkAction = () => {
        if (!bulkAction || selectedApplications.length === 0) return;

        if (bulkAction === 'assign') {
            setShowBulkModal(true);
        }
    };

    const executeBulkAction = async (additionalData: any = {}) => {
        try {
            const response = await fetch('/admin/applications/bulk-action', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    application_ids: selectedApplications,
                    action: 'assign',
                    ...additionalData,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert(data.message);
                setSelectedApplications([]);
                setShowBulkModal(false);
                setBulkAction('');

                // Force a full page reload to ensure fresh data with relationships
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            } else {
                alert(data.message || 'Bulk assignment failed');
            }
        } catch (error) {
            alert('An error occurred during bulk assignment');
        }
    };

    // Auto-apply filters when they change
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            handleFilterChange();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [search, statusFilter, serviceFilter, assignedFilter]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    return (
        <>
            <Head title="Application Management" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <ApplicationHeading />

                        {/* Statistics Cards */}
                        <div className="row mb-4">
                            <div className="col-lg-3 col-6">
                                <div className="block-rounded block">
                                    <div className="block-content block-content-full">
                                        <div className="py-3 text-center">
                                            <div className="fs-2 fw-bold text-primary">{stats?.total || 0}</div>
                                            <div className="fs-sm fw-semibold text-uppercase text-muted">Total Applications</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="block-rounded block">
                                    <div className="block-content block-content-full">
                                        <div className="py-3 text-center">
                                            <div className="fs-2 fw-bold text-warning">{stats?.pending || 0}</div>
                                            <div className="fs-sm fw-semibold text-uppercase text-muted">Pending</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="block-rounded block">
                                    <div className="block-content block-content-full">
                                        <div className="py-3 text-center">
                                            <div className="fs-2 fw-bold text-info">{stats?.in_review || 0}</div>
                                            <div className="fs-sm fw-semibold text-uppercase text-muted">In Review</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="block-rounded block">
                                    <div className="block-content block-content-full">
                                        <div className="py-3 text-center">
                                            <div className="fs-2 fw-bold text-success">{stats?.approved || 0}</div>
                                            <div className="fs-sm fw-semibold text-uppercase text-muted">Approved</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="block-rounded block">
                            <div className="block-header block-header-default">
                                <h3 className="block-title">Application Management</h3>
                                <div className="flex items-center gap-2">
                                    {/* Filters */}
                                    <div className="d-flex gap-2">
                                        <select
                                            className="form-select form-select-sm"
                                            value={statusFilter}
                                            onChange={(e) => setStatusFilter(e.target.value)}
                                        >
                                            <option value="">All Statuses</option>
                                            <option value="pending">Pending</option>
                                            <option value="in_review">In Review</option>
                                            <option value="approved">Approved</option>
                                            <option value="rejected">Rejected</option>
                                            <option value="completed">Completed</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>

                                        <select
                                            className="form-select form-select-sm"
                                            value={assignedFilter}
                                            onChange={(e) => setAssignedFilter(e.target.value)}
                                        >
                                            <option value="">All Assignments</option>
                                            <option value="unassigned">Unassigned</option>
                                            {officers?.map((officer: any) => (
                                                <option key={officer.id} value={officer.id}>
                                                    {officer.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Search */}
                                    <div className="search-bar">
                                        <div className="input-group">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search applications..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                ref={SearchRef}
                                            />
                                            <button className="btn btn-outline-secondary" type="button">
                                                <IoSearch />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bulk Actions */}
                            {selectedApplications.length > 0 && (
                                <div className="block-header block-header-default bg-light">
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="fw-semibold">
                                            {selectedApplications.length} application{selectedApplications.length > 1 ? 's' : ''} selected
                                        </span>
                                        <select
                                            className="form-select form-select-sm"
                                            value={bulkAction}
                                            onChange={(e) => setBulkAction(e.target.value)}
                                        >
                                            <option value="">Choose action...</option>
                                            <option value="assign">Assign to Officer</option>
                                        </select>
                                        <button className="btn btn-sm btn-primary" onClick={handleBulkAction} disabled={!bulkAction}>
                                            Apply
                                        </button>
                                        <button className="btn btn-sm btn-secondary" onClick={() => setSelectedApplications([])}>
                                            Clear
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="block-content">
                                <div className="table-responsive">
                                    <table className="table-striped table-vcenter table">
                                        <thead>
                                            <tr>
                                                <th>
                                                    <input
                                                        type="checkbox"
                                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                                        checked={
                                                            selectedApplications.length === applications?.data?.length &&
                                                            applications?.data?.length > 0
                                                        }
                                                    />
                                                </th>
                                                <th>Application #</th>
                                                <th>Applicant</th>
                                                <th>Service</th>
                                                <th>Status</th>
                                                <th>Workflow Status</th>
                                                <th>Assigned To</th>
                                                <th>Submitted</th>
                                                <th className="text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applications?.data && applications.data.length > 0 ? (
                                                applications.data.map((application: any) => (
                                                    <tr key={application.id}>
                                                        <td>
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedApplications.includes(application.id)}
                                                                onChange={(e) => handleSelectApplication(application.id, e.target.checked)}
                                                            />
                                                        </td>
                                                        <td>
                                                            <Link href={`/admin/applications/${application.id}`} className="fw-semibold text-primary">
                                                                {application.application_number}
                                                            </Link>
                                                        </td>
                                                        <td>
                                                            <div>
                                                                <div className="fw-semibold">{application.applicant?.name}</div>
                                                                <div className="fs-sm text-muted">{application.applicant?.email}</div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div>
                                                                <div className="fw-semibold">{application.service?.title}</div>
                                                                <div className="fs-sm text-muted">{application.service?.serviceCategory?.name}</div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className={`badge ${getStatusColor(application.status)}`}>
                                                                {getStatusText(application.status)}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            {(() => {
                                                                const workflowStatus = getWorkflowStatus(application);
                                                                return (
                                                                    <span className={`badge ${workflowStatus.color}`}>{workflowStatus.status}</span>
                                                                );
                                                            })()}
                                                        </td>
                                                        <td>
                                                            {application.assigned_officer ? (
                                                                <span className="badge text-info fs-5">{application.assigned_officer.name}</span>
                                                            ) : (
                                                                <span className="text-muted">Unassigned</span>
                                                            )}
                                                        </td>
                                                        <td>{new Date(application.created_at).toLocaleDateString()}</td>
                                                        <td className="text-center">
                                                            <Link href={`/admin/applications/${application.id}`} className="btn btn-sm btn-primary">
                                                                <i className="fa fa-eye me-1"></i> View
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={9} className="py-4 text-center">
                                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                        <p className="text-muted">No applications found</p>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                {applications && applications.last_page > 1 && (
                                    <div className="d-flex justify-content-center mt-3">
                                        <nav>
                                            <ul className="pagination">
                                                {applications.links.map((link: any, index: number) => (
                                                    <li
                                                        key={index}
                                                        className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}
                                                    >
                                                        <a
                                                            className="page-link"
                                                            href={link.url || '#'}
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>
                                        </nav>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>

                {/* Bulk Action Modal */}
                {showBulkModal && (
                    <>
                        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                            <div className="modal-dialog modal-dialog-centered modal-lg">
                                <div className="modal-content border-0 bg-white shadow-lg">
                                    <div className="modal-header bg-primary text-white">
                                        <h5 className="modal-title">
                                            <i className="fa fa-tasks me-2"></i> Bulk Assignment
                                        </h5>
                                        <button type="button" className="btn-close btn-close-white" onClick={() => setShowBulkModal(false)}></button>
                                    </div>

                                    <div className="modal-body p-4">
                                        <p className="mb-4 text-muted">
                                            Assign {selectedApplications.length} selected application{selectedApplications.length > 1 ? 's' : ''} to
                                            an officer.
                                        </p>

                                        <form className="row g-3">
                                            <div className="col-md-12">
                                                <label htmlFor="bulkAssignOfficer" className="form-label">
                                                    Assign to Officer *
                                                </label>
                                                <select className="form-select" id="bulkAssignOfficer" required>
                                                    <option value="">Select Officer</option>
                                                    {officers?.map((officer: any) => (
                                                        <option key={officer.id} value={officer.id}>
                                                            {officer.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="col-12 mt-3 text-end">
                                                <button type="button" className="btn btn-secondary me-2" onClick={() => setShowBulkModal(false)}>
                                                    Cancel
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={() => {
                                                        const officerId = (document.getElementById('bulkAssignOfficer') as HTMLSelectElement).value;
                                                        if (!officerId) {
                                                            alert('Please select an officer');
                                                            return;
                                                        }

                                                        executeBulkAction({ assigned_to_user_id: officerId });
                                                    }}
                                                >
                                                    <i className="fa fa-check me-1"></i>
                                                    Assign to {selectedApplications.length} Application{selectedApplications.length > 1 ? 's' : ''}
                                                </button>
                                            </div>
                                        </form>
                                    </div>

                                    <div className="modal-footer border-0"></div>
                                </div>
                            </div>
                        </div>

                        <div className="modal-backdrop fade show" onClick={() => setShowBulkModal(false)}></div>
                    </>
                )}
            </Layout>
        </>
    );
};

export default Application;
