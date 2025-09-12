import React from 'react';

type ModalProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const AppointmentForm = ({ setIsOpen }: ModalProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-calendar-check me-2"></i> New Appointment
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">Fill in the details below to schedule a new appointment.</p>

                            <form className="row g-3">
                                <div className="col-md-6">
                                    <label htmlFor="application_id" className="form-label">
                                        Application
                                    </label>
                                    <select id="application_id" className="form-select">
                                        <option value="">Select Application (Optional)</option>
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
                                    <label htmlFor="patient_user_id" className="form-label">
                                        Patient
                                    </label>
                                    <select id="patient_user_id" className="form-select">
                                        <option value="">Select Patient</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="doctor_user_id" className="form-label">
                                        Doctor
                                    </label>
                                    <select id="doctor_user_id" className="form-select">
                                        <option value="">Select Doctor (Optional)</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="appointment_date" className="form-label">
                                        Appointment Date & Time
                                    </label>
                                    <input type="datetime-local" className="form-control" id="appointment_date" />
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="status" className="form-label">
                                        Status
                                    </label>
                                    <select id="status" className="form-select">
                                        <option value="scheduled">Scheduled</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="canceled">Canceled</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <i className="fa fa-plus me-1"></i> Schedule Appointment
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

export default AppointmentForm;
