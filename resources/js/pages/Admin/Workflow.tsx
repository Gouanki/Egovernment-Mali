import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';
import { TableHeading } from './Layout/TableHeading';

const Workflow = () => {
    const { applications, stats, workflows } = usePage().props as any;
    const [activeTab, setActiveTab] = useState<'pending' | 'processing' | 'completed'>('pending');
    const [selectedApplication, setSelectedApplication] = useState<any>(null);

    const getStatusBadge = (status: string) => {
        const badges = {
            pending: 'badge-warning',
            processing: 'badge-info',
            approved: 'badge-success',
            rejected: 'badge-danger',
            completed: 'badge-success',
        };
        return badges[status as keyof typeof badges] || 'badge-secondary';
    };

    const getPriorityBadge = (priority: string) => {
        const badges = {
            high: 'badge-danger',
            normal: 'badge-warning',
            low: 'badge-info',
        };
        return badges[priority as keyof typeof badges] || 'badge-secondary';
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

    const handleStartProcessing = async (application: any) => {
        try {
            // First assign the application to current user if not already assigned
            if (!application.assigned_to_user_id) {
                const assignResponse = await fetch(`/admin/applications/${application.id}/assign`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                    },
                    body: JSON.stringify({
                        assigned_to_user_id: null, // This will assign to current user
                    }),
                });

                if (!assignResponse.ok) {
                    const errorData = await assignResponse.json();
                    alert(errorData.message || 'Failed to assign application');
                    return;
                }
            }

            // Then assign workflow if not already assigned
            if (!application.current_workflow_id) {
                const workflowResponse = await fetch(`/admin/applications/${application.id}/assign-workflow`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                    },
                });

                if (!workflowResponse.ok) {
                    const errorData = await workflowResponse.json();
                    alert(errorData.message || 'Failed to assign workflow to application');
                    return;
                }
            }

            // Finally start processing
            const response = await fetch(`/admin/applications/${application.id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    status: 'in_review',
                    notes: 'Started processing application',
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Application processing started successfully');
                router.reload();
            } else {
                alert(data.message || 'Failed to start processing');
            }
        } catch (error) {
            console.error('Start processing error:', error);
            alert('An error occurred while starting processing');
        }
    };

    const handleApproveApplication = async (application: any) => {
        try {
            const response = await fetch(`/admin/applications/${application.id}/workflow-progress`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    action: 'approve',
                    notes: 'Application approved in workflow',
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Application approved successfully');
                // Close modal if open and reload
                setSelectedApplication(null);
                router.reload();
            } else {
                alert(data.message || 'Failed to approve application');
            }
        } catch (error) {
            alert('An error occurred while approving application');
        }
    };

    const handleRejectApplication = async (application: any) => {
        try {
            const response = await fetch(`/admin/applications/${application.id}/workflow-progress`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    action: 'reject',
                    notes: 'Application rejected in workflow',
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Application rejected successfully');
                // Close modal if open and reload
                setSelectedApplication(null);
                router.reload();
            } else {
                alert(data.message || 'Failed to reject application');
            }
        } catch (error) {
            alert('An error occurred while rejecting application');
        }
    };

    const handleReassignApplication = async (application: any) => {
        // Get available users for reassignment (upper-level roles)
        const newAssigneeId = prompt('Enter the User ID to reassign to (managers/admins only):');
        if (!newAssigneeId) return;

        try {
            const response = await fetch(`/admin/applications/${application.id}/assign`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    assigned_to_user_id: parseInt(newAssigneeId),
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Application reassigned successfully');
                router.reload();
            } else {
                alert(data.message || 'Failed to reassign application');
            }
        } catch (error) {
            alert('An error occurred while reassigning application');
        }
    };

    return (
        <>
            <Head title="Application Processing" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />

                        {/* Statistics Cards */}
                        <div className="row mb-4">
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-warning">{stats?.pending || 0}</div>
                                        <div className="text-muted">Pending Applications</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-info">{stats?.processing || 0}</div>
                                        <div className="text-muted">In Processing</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-success">{stats?.completed || 0}</div>
                                        <div className="text-muted">Total Completed</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-info">{stats?.completed_today || 0}</div>
                                        <div className="text-muted">Completed Today</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="block-rounded block">
                            <ul className="nav nav-tabs nav-tabs-block" role="tablist">
                                <li className="nav-item">
                                    <button className={`nav-link ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
                                        <i className="fa fa-clock me-1"></i> Pending ({stats?.pending || 0})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'processing' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('processing')}
                                    >
                                        <i className="fa fa-cog me-1"></i> Processing ({stats?.processing || 0})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'completed' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('completed')}
                                    >
                                        <i className="fa fa-check me-1"></i> Completed ({stats?.completed || 0})
                                    </button>
                                </li>
                            </ul>

                            <div className="block-content">
                                {activeTab === 'pending' && (
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>Application #</th>
                                                    <th>Service</th>
                                                    <th>Applicant</th>
                                                    <th>Institution</th>
                                                    <th>Priority</th>
                                                    <th>Submitted</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {applications
                                                    ?.filter((app: any) => app.status === 'pending')
                                                    .map((app: any) => (
                                                        <tr key={app.id}>
                                                            <td>
                                                                <strong>{app.application_number}</strong>
                                                            </td>
                                                            <td>{app.service?.title}</td>
                                                            <td>{app.applicant?.name}</td>
                                                            <td>{app.institution?.name}</td>
                                                            <td>
                                                                <span className={`badge ${getPriorityBadge(app.priority || 'normal')}`}>
                                                                    {app.priority || 'normal'}
                                                                </span>
                                                            </td>
                                                            <td>{new Date(app.created_at).toLocaleDateString()}</td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-primary me-1"
                                                                    onClick={() => setSelectedApplication(app)}
                                                                >
                                                                    <i className="fa fa-eye"></i> Review
                                                                </button>
                                                                <button className="btn btn-sm btn-success" onClick={() => handleStartProcessing(app)}>
                                                                    <i className="fa fa-play"></i> Start Processing
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {activeTab === 'processing' && (
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>Application #</th>
                                                    <th>Service</th>
                                                    <th>Applicant</th>
                                                    <th>Current Step</th>
                                                    <th>Assigned Agent</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {applications
                                                    ?.filter((app: any) => app.status === 'in_review' || app.status === 'processing')
                                                    .map((app: any) => (
                                                        <tr key={app.id}>
                                                            <td>
                                                                <strong>{app.application_number}</strong>
                                                            </td>
                                                            <td>{app.service?.title}</td>
                                                            <td>{app.applicant?.name}</td>
                                                            <td>{app.currentWorkflow?.name || 'No workflow step'}</td>
                                                            <td>{app.assignedOfficer?.name || 'Unassigned'}</td>
                                                            <td>
                                                                <span className={`badge ${getStatusBadge(app.status)}`}>
                                                                    {getStatusText(app.status)}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-primary me-1"
                                                                    onClick={() => setSelectedApplication(app)}
                                                                >
                                                                    <i className="fa fa-edit"></i> Process
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-success me-1"
                                                                    onClick={() => handleApproveApplication(app)}
                                                                >
                                                                    <i className="fa fa-check"></i> Approve
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-danger"
                                                                    onClick={() => handleRejectApplication(app)}
                                                                >
                                                                    <i className="fa fa-times"></i> Reject
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {activeTab === 'completed' && (
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>Application #</th>
                                                    <th>Service</th>
                                                    <th>Applicant</th>
                                                    <th>Final Status</th>
                                                    <th>Completed Date</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {applications
                                                    ?.filter(
                                                        (app: any) =>
                                                            ['completed', 'approved', 'rejected'].includes(app.status) && app.current_workflow_id,
                                                    )
                                                    .map((app: any) => (
                                                        <tr key={app.id}>
                                                            <td>
                                                                <strong>{app.application_number}</strong>
                                                            </td>
                                                            <td>{app.service?.title}</td>
                                                            <td>{app.applicant?.name}</td>
                                                            <td>
                                                                <span className={`badge ${getStatusBadge(app.status)}`}>
                                                                    {getStatusText(app.status)}
                                                                </span>
                                                            </td>
                                                            <td>{new Date(app.updated_at).toLocaleDateString()}</td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-info me-1"
                                                                    onClick={() => setSelectedApplication(app)}
                                                                >
                                                                    <i className="fa fa-eye"></i> View
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                {(applications?.filter(
                                                    (app: any) =>
                                                        ['completed', 'approved', 'rejected'].includes(app.status) && app.current_workflow_id,
                                                ).length || 0) === 0 && (
                                                    <tr>
                                                        <td colSpan={6} className="py-5 text-center">
                                                            <i className="fa fa-check-circle fa-3x text-success mb-3"></i>
                                                            <h4>No completed workflow applications</h4>
                                                            <p className="text-muted">
                                                                Applications that have completed the workflow process will appear here
                                                            </p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* Application Details Modal */}
                        {selectedApplication && (
                            <>
                                <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                                    <div className="modal-dialog modal-dialog-centered modal-lg">
                                        <div className="modal-content border-0 bg-white shadow-lg">
                                            <div className="modal-header bg-primary text-white">
                                                <h5 className="modal-title">
                                                    <i className="fa fa-file-text me-2"></i> Application {selectedApplication.application_number}
                                                </h5>
                                                <button
                                                    type="button"
                                                    className="btn-close btn-close-white"
                                                    onClick={() => setSelectedApplication(null)}
                                                ></button>
                                            </div>

                                            <div className="modal-body p-4">
                                                <p className="mb-4 text-muted">
                                                    View detailed information about this application and its processing status.
                                                </p>

                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <h6>Application Details</h6>
                                                        <p>
                                                            <strong>Service:</strong> {selectedApplication.service?.title}
                                                        </p>
                                                        <p>
                                                            <strong>Applicant:</strong> {selectedApplication.applicant?.name}
                                                        </p>
                                                        <p>
                                                            <strong>Institution:</strong> {selectedApplication.institution?.name}
                                                        </p>
                                                        <p>
                                                            <strong>Submitted:</strong>{' '}
                                                            {new Date(selectedApplication.created_at).toLocaleDateString()}
                                                        </p>
                                                        <p>
                                                            <strong>Priority:</strong>
                                                            <span
                                                                className={`badge ${getPriorityBadge(selectedApplication.priority || 'normal')} ms-2`}
                                                            >
                                                                {selectedApplication.priority || 'normal'}
                                                            </span>
                                                        </p>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <h6>Processing Information</h6>
                                                        <p>
                                                            <strong>Status:</strong>
                                                            <span className={`badge ${getStatusBadge(selectedApplication.status)} ms-2`}>
                                                                {getStatusText(selectedApplication.status)}
                                                            </span>
                                                        </p>
                                                        <p>
                                                            <strong>Current Step:</strong>{' '}
                                                            {selectedApplication.currentWorkflow ? (
                                                                <span>
                                                                    {selectedApplication.currentWorkflow.name}
                                                                    <small className="ms-2 text-muted">
                                                                        (Step {selectedApplication.currentWorkflow.step_order} •{' '}
                                                                        {selectedApplication.currentWorkflow.role_required} •{' '}
                                                                        {selectedApplication.currentWorkflow.action_required})
                                                                    </small>
                                                                </span>
                                                            ) : selectedApplication.status === 'pending' ? (
                                                                <span className="text-warning">
                                                                    <i className="fa fa-exclamation-triangle me-1"></i>
                                                                    Workflow not assigned yet - click "Start Processing" to begin
                                                                </span>
                                                            ) : (
                                                                <span className="text-muted">
                                                                    <i className="fa fa-info-circle me-1"></i>
                                                                    No active workflow step
                                                                </span>
                                                            )}
                                                        </p>
                                                        <p>
                                                            <strong>Assigned Officer:</strong>{' '}
                                                            {selectedApplication.assignedOfficer?.name || 'Not assigned'}
                                                        </p>
                                                        <p>
                                                            <strong>Step Started:</strong>{' '}
                                                            {selectedApplication.step_started_at
                                                                ? new Date(selectedApplication.step_started_at).toLocaleDateString()
                                                                : 'Not started'}
                                                        </p>
                                                        <p>
                                                            <strong>Deadline:</strong>{' '}
                                                            {selectedApplication.step_deadline_at
                                                                ? new Date(selectedApplication.step_deadline_at).toLocaleDateString()
                                                                : 'No deadline'}
                                                        </p>
                                                    </div>
                                                </div>

                                                {selectedApplication.documents && selectedApplication.documents.length > 0 && (
                                                    <div className="mt-4">
                                                        <h6>Application Documents</h6>
                                                        <div className="list-group">
                                                            {selectedApplication.documents.map((doc: any, index: number) => {
                                                                const fileName = doc.file_path.split('/').pop() || 'Unknown File';
                                                                const fileExtension = fileName.split('.').pop()?.toLowerCase();
                                                                let iconClass = 'fa fa-file';

                                                                // Set appropriate icon based on file extension
                                                                if (fileExtension === 'pdf') iconClass = 'fa fa-file-pdf';
                                                                else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension || ''))
                                                                    iconClass = 'fa fa-file-image';
                                                                else if (['doc', 'docx'].includes(fileExtension || '')) iconClass = 'fa fa-file-word';
                                                                else if (['xls', 'xlsx'].includes(fileExtension || ''))
                                                                    iconClass = 'fa fa-file-excel';

                                                                return (
                                                                    <a
                                                                        key={index}
                                                                        href={`/admin/applications/${selectedApplication.id}/documents/${doc.id}/download`}
                                                                        className="list-group-item list-group-item-action"
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        title="Click to view document"
                                                                    >
                                                                        <i className={`${iconClass} me-2`}></i> {fileName}
                                                                        <small className="ms-2 text-muted">(View)</small>
                                                                        {doc.description && (
                                                                            <div className="small mt-1 text-muted">{doc.description}</div>
                                                                        )}
                                                                    </a>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="modal-footer border-0">
                                                <button type="button" className="btn btn-secondary me-2" onClick={() => setSelectedApplication(null)}>
                                                    Close
                                                </button>
                                                {selectedApplication.status === 'in_review' && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="btn btn-success me-1"
                                                            onClick={() => handleApproveApplication(selectedApplication)}
                                                        >
                                                            <i className="fa fa-check me-1"></i> Approve
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-danger me-1"
                                                            onClick={() => handleRejectApplication(selectedApplication)}
                                                        >
                                                            <i className="fa fa-times me-1"></i> Reject
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-warning"
                                                            onClick={() => handleReassignApplication(selectedApplication)}
                                                        >
                                                            <i className="fa fa-share me-1"></i> Reassign
                                                        </button>
                                                    </>
                                                )}
                                            </div>

                                            <div className="modal-footer border-0"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-backdrop fade show" onClick={() => setSelectedApplication(null)}></div>
                            </>
                        )}
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default Workflow;
