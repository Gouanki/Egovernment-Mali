import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';

const ApplicationDetail = () => {
    const { application, officers } = usePage().props as any;
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [statusForm, setStatusForm] = useState({
        status: application.status,
        notes: '',
    });
    const [assignForm, setAssignForm] = useState({
        assigned_to_user_id: application.assigned_to_user_id || '',
    });
    const [processing, setProcessing] = useState(false);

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

    const handleStatusUpdate = async () => {
        setProcessing(true);
        try {
            const response = await fetch(`/admin/applications/${application.id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify(statusForm),
            });

            const data = await response.json();

            if (data.success) {
                alert('Status updated successfully');
                setShowStatusModal(false);
                window.location.reload();
            } else {
                alert(data.message || 'Failed to update status');
            }
        } catch (error) {
            alert('An error occurred while updating status');
        } finally {
            setProcessing(false);
        }
    };

    const handleAssignment = async () => {
        setProcessing(true);
        try {
            const response = await fetch(`/admin/applications/${application.id}/assign`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify(assignForm),
            });

            const data = await response.json();

            if (data.success) {
                alert('Application assigned successfully');
                setShowAssignModal(false);
                window.location.reload();
            } else {
                alert(data.message || 'Failed to assign application');
            }
        } catch (error) {
            alert('An error occurred while assigning application');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            <Head title={`Application ${application.application_number} - Admin`} />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        {/* Header */}
                        <div className="block-rounded block">
                            <div className="block-header block-header-default">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h3 className="block-title">Application {application.application_number}</h3>
                                        <div className="block-options">
                                            <span className={`badge ${getStatusColor(application.status)} fs-base`}>
                                                {getStatusText(application.status)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="btn-group">
                                        <Link href="/admin/applications" className="btn btn-secondary">
                                            <i className="fa fa-arrow-left me-1"></i> Back to Applications
                                        </Link>
                                        <button className="btn btn-primary" onClick={() => setShowStatusModal(true)}>
                                            <i className="fa fa-edit me-1"></i> Update Status
                                        </button>
                                        <button className="btn btn-info" onClick={() => setShowAssignModal(true)}>
                                            <i className="fa fa-user me-1"></i> Assign Officer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            {/* Main Content */}
                            <div className="col-lg-8">
                                {/* Application Information */}
                                <div className="block-rounded block">
                                    <div className="block-header block-header-default">
                                        <h3 className="block-title">Application Information</h3>
                                    </div>
                                    <div className="block-content">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Application Number</label>
                                                    <p className="mb-0">{application.application_number}</p>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Service</label>
                                                    <p className="mb-0">
                                                        {application.service?.title}
                                                        <br />
                                                        <small className="text-muted">{application.service?.serviceCategory?.name}</small>
                                                    </p>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Submitted Date</label>
                                                    <p className="mb-0">
                                                        {new Date(application.created_at).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Applicant</label>
                                                    <p className="mb-0">
                                                        {application.applicant?.name}
                                                        <br />
                                                        <small className="text-muted">{application.applicant?.email}</small>
                                                    </p>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Assigned Officer</label>
                                                    <p className="mb-0">
                                                        {application.assignedOfficer ? (
                                                            <span className="badge badge-info">{application.assignedOfficer.name}</span>
                                                        ) : (
                                                            <span className="text-muted">Not assigned</span>
                                                        )}
                                                    </p>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Last Updated</label>
                                                    <p className="mb-0">
                                                        {new Date(application.updated_at).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {application.location && (
                                            <div className="mb-3">
                                                <label className="form-label fw-semibold">Location</label>
                                                <p className="mb-0">{application.location.name}</p>
                                            </div>
                                        )}

                                        {application.institution && (
                                            <div className="mb-3">
                                                <label className="form-label fw-semibold">Institution</label>
                                                <p className="mb-0">{application.institution.name}</p>
                                            </div>
                                        )}

                                        {application.processing_notes && (
                                            <div className="mb-3">
                                                <label className="form-label fw-semibold">Processing Notes</label>
                                                <p className="mb-0">{application.processing_notes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Form Data */}
                                {application.data && application.data.length > 0 && (
                                    <div className="block-rounded block">
                                        <div className="block-header block-header-default">
                                            <h3 className="block-title">Application Form Data</h3>
                                        </div>
                                        <div className="block-content">
                                            <div className="row">
                                                {application.data.map((item: any) => (
                                                    <div key={item.id} className="col-md-6 mb-3">
                                                        <label className="form-label fw-semibold">
                                                            {item.formField?.label || `Field ${item.form_field_id}`}
                                                        </label>
                                                        <p className="mb-0">{item.value || <span className="text-muted">No value provided</span>}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Documents */}
                                {application.documents && application.documents.length > 0 && (
                                    <div className="block-rounded block">
                                        <div className="block-header block-header-default">
                                            <h3 className="block-title">Documents</h3>
                                        </div>
                                        <div className="block-content">
                                            <div className="row">
                                                {application.documents.map((doc: any) => (
                                                    <div key={doc.id} className="col-md-6 mb-3">
                                                        <div className="card">
                                                            <div className="card-body">
                                                                <h6 className="card-title">{doc.description}</h6>
                                                                <p className="card-text small text-muted">
                                                                    Uploaded: {new Date(doc.created_at).toLocaleDateString()}
                                                                </p>
                                                                <a
                                                                    href={`/storage/${doc.file_path}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="btn btn-sm btn-primary"
                                                                >
                                                                    <i className="fa fa-download me-1"></i> View Document
                                                                </a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar */}
                            <div className="col-lg-4">
                                {/* Application History */}
                                {application.history && application.history.length > 0 && (
                                    <div className="block-rounded block">
                                        <div className="block-header block-header-default">
                                            <h3 className="block-title">Application History</h3>
                                        </div>
                                        <div className="block-content">
                                            <div className="timeline">
                                                {application.history.map((entry: any) => (
                                                    <div key={entry.id} className="timeline-item">
                                                        <div className="timeline-indicator">
                                                            <i className="fa fa-circle"></i>
                                                        </div>
                                                        <div className="timeline-content">
                                                            <p className="mb-1">
                                                                <strong>{entry.action.replace('_', ' ').toUpperCase()}</strong>
                                                            </p>
                                                            <p className="small mb-1 text-muted">
                                                                {new Date(entry.created_at).toLocaleDateString('en-US', {
                                                                    year: 'numeric',
                                                                    month: 'long',
                                                                    day: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit',
                                                                })}
                                                            </p>
                                                            {entry.payload && (
                                                                <div className="small">
                                                                    {Object.entries(JSON.parse(entry.payload)).map(([key, value]: [string, any]) => (
                                                                        <div key={key}>
                                                                            <strong>{key.replace('_', ' ')}:</strong> {String(value)}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Quick Actions */}
                                <div className="block-rounded block">
                                    <div className="block-header block-header-default">
                                        <h3 className="block-title">Quick Actions</h3>
                                    </div>
                                    <div className="block-content">
                                        <div className="d-grid gap-2">
                                            {application.status === 'pending' && (
                                                <>
                                                    <button
                                                        className="btn btn-success"
                                                        onClick={() => {
                                                            setStatusForm({ status: 'approved', notes: 'Approved via quick action' });
                                                            setShowStatusModal(true);
                                                        }}
                                                    >
                                                        <i className="fa fa-check me-1"></i> Quick Approve
                                                    </button>
                                                    <button
                                                        className="btn btn-danger"
                                                        onClick={() => {
                                                            setStatusForm({ status: 'rejected', notes: 'Rejected via quick action' });
                                                            setShowStatusModal(true);
                                                        }}
                                                    >
                                                        <i className="fa fa-times me-1"></i> Quick Reject
                                                    </button>
                                                </>
                                            )}
                                            {application.status === 'in_review' && (
                                                <button
                                                    className="btn btn-success"
                                                    onClick={() => {
                                                        setStatusForm({ status: 'approved', notes: 'Approved after review' });
                                                        setShowStatusModal(true);
                                                    }}
                                                >
                                                    <i className="fa fa-check me-1"></i> Approve
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Status Update Modal */}
                {showStatusModal && (
                    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Update Application Status</h5>
                                    <button type="button" className="btn-close" onClick={() => setShowStatusModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">New Status</label>
                                        <select
                                            className="form-select"
                                            value={statusForm.status}
                                            onChange={(e) => setStatusForm({ ...statusForm, status: e.target.value })}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="in_review">In Review</option>
                                            <option value="approved">Approved</option>
                                            <option value="rejected">Rejected</option>
                                            <option value="completed">Completed</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Notes</label>
                                        <textarea
                                            className="form-control"
                                            rows={3}
                                            value={statusForm.notes}
                                            onChange={(e) => setStatusForm({ ...statusForm, notes: e.target.value })}
                                            placeholder="Optional notes for this status update"
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowStatusModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleStatusUpdate} disabled={processing}>
                                        {processing ? 'Updating...' : 'Update Status'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Assignment Modal */}
                {showAssignModal && (
                    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Assign Application to Officer</h5>
                                    <button type="button" className="btn-close" onClick={() => setShowAssignModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Select Officer</label>
                                        <select
                                            className="form-select"
                                            value={assignForm.assigned_to_user_id}
                                            onChange={(e) => setAssignForm({ assigned_to_user_id: e.target.value })}
                                        >
                                            <option value="">Unassign</option>
                                            {officers?.map((officer: any) => (
                                                <option key={officer.id} value={officer.id}>
                                                    {officer.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowAssignModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleAssignment} disabled={processing}>
                                        {processing ? 'Assigning...' : 'Assign Officer'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Layout>
        </>
    );
};

export default ApplicationDetail;
