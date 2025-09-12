import React from 'react';

type ModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const DiplomaForm = ({ setIsOpen }: ModalProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-certificate me-2"></i> New Diploma
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">Fill in the details below to add a new diploma.</p>

                            <form className="row g-3">
                                <div className="col-md-6">
                                    <label htmlFor="user_id" className="form-label">
                                        User
                                    </label>
                                    <select id="user_id" className="form-select">
                                        <option value="">Select User</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="institution_id" className="form-label">
                                        Institution
                                    </label>
                                    <select id="institution_id" className="form-select">
                                        <option value="">Select Institution</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="diploma_type" className="form-label">
                                        Diploma Type
                                    </label>
                                    <select id="diploma_type" className="form-select">
                                        <option value="DEF">DEF</option>
                                        <option value="BAC">BAC</option>
                                        <option value="Licence">Licence</option>
                                        <option value="Master">Master</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="year" className="form-label">
                                        Year
                                    </label>
                                    <input type="number" className="form-control" id="year" placeholder="e.g. 2023" />
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="serial_number" className="form-label">
                                        Serial Number
                                    </label>
                                    <input type="text" className="form-control" id="serial_number" placeholder="Unique serial number" />
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="digital_copy" className="form-label">
                                        Digital Copy
                                    </label>
                                    <input type="file" className="form-control" id="digital_copy" />
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <i className="fa fa-plus me-1"></i> Add Diploma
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

export default DiplomaForm;
