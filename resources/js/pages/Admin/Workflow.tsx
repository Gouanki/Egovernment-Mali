import { Head } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';
import { TableHeading } from './Layout/TableHeading';

const Workflow = () => {
    const [activeTab, setActiveTab] = useState<'pending' | 'processing' | 'completed'>('pending');
    const [selectedApplication, setSelectedApplication] = useState<any>(null);

    // Mock data - in real app this would come from API
    const mockApplications = [
        {
            id: 1,
            application_number: 'APP-2025-001',
            service: 'National ID Application',
            applicant: 'John Doe',
            institution: 'Ministry of Interior',
            status: 'pending',
            submitted_date: '2025-08-30',
            priority: 'high',
            current_step: 'Document Verification',
            assigned_agent: null,
        },
        {
            id: 2,
            application_number: 'APP-2025-002',
            service: 'Birth Certificate',
            applicant: 'Jane Smith',
            institution: 'Civil Registry Office',
            status: 'processing',
            submitted_date: '2025-08-29',
            priority: 'normal',
            current_step: 'Review Application',
            assigned_agent: 'Agent Johnson',
        },
    ];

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
                                        <div className="display-4 text-warning">12</div>
                                        <div className="text-muted">Pending Applications</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-info">8</div>
                                        <div className="text-muted">In Processing</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-success">45</div>
                                        <div className="text-muted">Approved Today</div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card">
                                    <div className="card-body text-center">
                                        <div className="display-4 text-danger">3</div>
                                        <div className="text-muted">Rejected Today</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="block-rounded block">
                            <ul className="nav nav-tabs nav-tabs-block" role="tablist">
                                <li className="nav-item">
                                    <button className={`nav-link ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
                                        <i className="fa fa-clock me-1"></i> Pending (
                                        {mockApplications.filter((app) => app.status === 'pending').length})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'processing' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('processing')}
                                    >
                                        <i className="fa fa-cog me-1"></i> Processing (
                                        {mockApplications.filter((app) => app.status === 'processing').length})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${activeTab === 'completed' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('completed')}
                                    >
                                        <i className="fa fa-check me-1"></i> Completed (0)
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
                                                {mockApplications
                                                    .filter((app) => app.status === 'pending')
                                                    .map((app) => (
                                                        <tr key={app.id}>
                                                            <td>
                                                                <strong>{app.application_number}</strong>
                                                            </td>
                                                            <td>{app.service}</td>
                                                            <td>{app.applicant}</td>
                                                            <td>{app.institution}</td>
                                                            <td>
                                                                <span className={`badge ${getPriorityBadge(app.priority)}`}>{app.priority}</span>
                                                            </td>
                                                            <td>{app.submitted_date}</td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-primary me-1"
                                                                    onClick={() => setSelectedApplication(app)}
                                                                >
                                                                    <i className="fa fa-eye"></i> Review
                                                                </button>
                                                                <button className="btn btn-sm btn-success">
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
                                                {mockApplications
                                                    .filter((app) => app.status === 'processing')
                                                    .map((app) => (
                                                        <tr key={app.id}>
                                                            <td>
                                                                <strong>{app.application_number}</strong>
                                                            </td>
                                                            <td>{app.service}</td>
                                                            <td>{app.applicant}</td>
                                                            <td>{app.current_step}</td>
                                                            <td>{app.assigned_agent || 'Unassigned'}</td>
                                                            <td>
                                                                <span className={`badge ${getStatusBadge(app.status)}`}>{app.status}</span>
                                                            </td>
                                                            <td>
                                                                <button
                                                                    className="btn btn-sm btn-primary me-1"
                                                                    onClick={() => setSelectedApplication(app)}
                                                                >
                                                                    <i className="fa fa-edit"></i> Process
                                                                </button>
                                                                <button className="btn btn-sm btn-info me-1">
                                                                    <i className="fa fa-history"></i> History
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {activeTab === 'completed' && (
                                    <div className="py-5 text-center">
                                        <i className="fa fa-check-circle fa-3x text-success mb-3"></i>
                                        <h4>No completed applications</h4>
                                        <p className="text-muted">Completed applications will appear here</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Application Details Modal */}
                        {selectedApplication && (
                            <>
                                <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1}>
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">
                                            <div className="modal-header">
                                                <h5 className="modal-title">Application {selectedApplication.application_number}</h5>
                                                <button type="button" className="btn-close" onClick={() => setSelectedApplication(null)}></button>
                                            </div>
                                            <div className="modal-body">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <h6>Application Details</h6>
                                                        <p>
                                                            <strong>Service:</strong> {selectedApplication.service}
                                                        </p>
                                                        <p>
                                                            <strong>Applicant:</strong> {selectedApplication.applicant}
                                                        </p>
                                                        <p>
                                                            <strong>Institution:</strong> {selectedApplication.institution}
                                                        </p>
                                                        <p>
                                                            <strong>Submitted:</strong> {selectedApplication.submitted_date}
                                                        </p>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <h6>Processing Information</h6>
                                                        <p>
                                                            <strong>Status:</strong>
                                                            <span className={`badge ${getStatusBadge(selectedApplication.status)} ms-2`}>
                                                                {selectedApplication.status}
                                                            </span>
                                                        </p>
                                                        <p>
                                                            <strong>Current Step:</strong> {selectedApplication.current_step}
                                                        </p>
                                                        <p>
                                                            <strong>Assigned Agent:</strong> {selectedApplication.assigned_agent || 'Not assigned'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="mt-4">
                                                    <h6>Application Documents</h6>
                                                    <div className="list-group">
                                                        <a href="#" className="list-group-item list-group-item-action">
                                                            <i className="fa fa-file-pdf me-2"></i> ID Document.pdf
                                                        </a>
                                                        <a href="#" className="list-group-item list-group-item-action">
                                                            <i className="fa fa-file-image me-2"></i> Photo.jpg
                                                        </a>
                                                        <a href="#" className="list-group-item list-group-item-action">
                                                            <i className="fa fa-file-word me-2"></i> Application Form.docx
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="modal-footer">
                                                <button type="button" className="btn btn-secondary" onClick={() => setSelectedApplication(null)}>
                                                    Close
                                                </button>
                                                <button type="button" className="btn btn-success me-1">
                                                    <i className="fa fa-check me-1"></i> Approve
                                                </button>
                                                <button type="button" className="btn btn-danger">
                                                    <i className="fa fa-times me-1"></i> Reject
                                                </button>
                                            </div>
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
