import React from 'react';

type InstitutionFormProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    data: any;
    setData: any;
    onSubmit: (e: React.FormEvent) => void;
    editingInstitution: any;
    processing: boolean;
    errors: any;
    locations: any[];
};

const InstitutionForm = ({ setIsOpen, data, setData, onSubmit, editingInstitution, processing, errors, locations }: InstitutionFormProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-building me-2"></i> {editingInstitution ? 'Edit Institution' : 'New Institution'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">
                                {editingInstitution ? 'Update the institution details below.' : 'Fill in the details below to add a new institution.'}
                            </p>

                            <form className="row g-3" onSubmit={onSubmit}>
                                <div className="col-md-6">
                                    <label htmlFor="institution_name" className="form-label">
                                        Institution Name *
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                        id="institution_name"
                                        placeholder="Enter institution name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="institution_type" className="form-label">
                                        Institution Type *
                                    </label>
                                    <select
                                        className={`form-select ${errors.type ? 'is-invalid' : ''}`}
                                        id="institution_type"
                                        value={data.type}
                                        onChange={(e) => setData('type', e.target.value)}
                                        required
                                    >
                                        <option value="national">National</option>
                                        <option value="regional">Regional</option>
                                        <option value="local">Local</option>
                                    </select>
                                    {errors.type && <div className="invalid-feedback">{errors.type}</div>}
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="institution_location" className="form-label">
                                        Location
                                    </label>
                                    <select
                                        className={`form-select ${errors.location_id ? 'is-invalid' : ''}`}
                                        id="institution_location"
                                        value={data.location_id}
                                        onChange={(e) => setData('location_id', e.target.value)}
                                    >
                                        <option value="">Select Location</option>
                                        {locations &&
                                            locations.map((location: any) => (
                                                <option key={location.id} value={location.id}>
                                                    {location.name} ({location.type})
                                                </option>
                                            ))}
                                    </select>
                                    {errors.location_id && <div className="invalid-feedback">{errors.location_id}</div>}
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="institution_address" className="form-label">
                                        Address
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                                        id="institution_address"
                                        rows={3}
                                        placeholder="Enter institution address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                    />
                                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        <i className={`fa ${editingInstitution ? 'fa-save' : 'fa-plus'} me-1`}></i>
                                        {processing ? 'Saving...' : editingInstitution ? 'Update Institution' : 'Add Institution'}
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

export default InstitutionForm;
