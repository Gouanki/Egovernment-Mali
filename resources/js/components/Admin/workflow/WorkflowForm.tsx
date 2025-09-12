import React from 'react';

type ModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const WorkflowForm = ({ setIsOpen }: ModalProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-code-branch me-2"></i> New Workflow Step
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">Fill in the details below to add a new workflow step.</p>

                            <form className="row g-3">
                                <div className="col-md-6">
                                    <label htmlFor="service_id" className="form-label">
                                        Service
                                    </label>
                                    <select id="service_id" className="form-select">
                                        <option value="">Select Service</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="workflow_name" className="form-label">
                                        Step Name
                                    </label>
                                    <input type="text" className="form-control" id="workflow_name" placeholder="e.g. Document Verification" />
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="step_order" className="form-label">
                                        Step Order
                                    </label>
                                    <input type="number" className="form-control" id="step_order" placeholder="1" min="1" />
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="role_required" className="form-label">
                                        Required Role
                                    </label>
                                    <select id="role_required" className="form-select">
                                        <option value="agent">Agent</option>
                                        <option value="officer">Officer</option>
                                        <option value="admin">Admin</option>
                                        <option value="super_admin">Super Admin</option>
                                    </select>
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="action_required" className="form-label">
                                        Required Action
                                    </label>
                                    <select id="action_required" className="form-select">
                                        <option value="approve">Approve</option>
                                        <option value="reject">Reject</option>
                                        <option value="verify">Verify</option>
                                        <option value="review">Review</option>
                                    </select>
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <i className="fa fa-plus me-1"></i> Add Workflow Step
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="modal-footer border-0"></div>
                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show" onClick={() => setIsOpen(false)}></div>
        </>
    );
};

export default WorkflowForm;
