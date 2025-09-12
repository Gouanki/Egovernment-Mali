import React from 'react';

type ServiceFormProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    data: any;
    setData: any;
    onSubmit: (e: React.FormEvent) => void;
    editingService: any;
    serviceCategories: any[];
    institutions: any[];
    processing: boolean;
    errors: any;
};

const ServiceForm = ({
    setIsOpen,
    data,
    setData,
    onSubmit,
    editingService,
    serviceCategories,
    institutions,
    processing,
    errors,
}: ServiceFormProps) => {
    return (
        <>
            {/* Modal */}
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-cogs me-2"></i> {editingService ? 'Edit Service' : 'New Service'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">
                                {editingService ? 'Update the service details below.' : 'Fill in the details below to add a new service.'}
                            </p>

                            <form className="row g-3" onSubmit={onSubmit}>
                                {/* Service Category */}
                                <div className="col-md-6">
                                    <label htmlFor="service_category_id" className="form-label">
                                        Service Category
                                    </label>
                                    <select
                                        id="service_category_id"
                                        className={`form-select ${errors.service_category_id ? 'is-invalid' : ''}`}
                                        value={data.service_category_id}
                                        onChange={(e) => setData('service_category_id', e.target.value)}
                                    >
                                        <option value="">Select Category</option>
                                        {serviceCategories &&
                                            serviceCategories.map((category: any) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                    </select>
                                    {errors.service_category_id && <div className="invalid-feedback">{errors.service_category_id}</div>}
                                </div>

                                {/* Service Institution */}
                                <div className="col-md-6">
                                    <label htmlFor="service_institution_id" className="form-label">
                                        Service Institution
                                    </label>
                                    <select
                                        id="service_institution_id"
                                        className={`form-select ${errors.institution_id ? 'is-invalid' : ''}`}
                                        value={data.institution_id}
                                        onChange={(e) => setData('institution_id', e.target.value)}
                                    >
                                        <option value="">Select Institution</option>
                                        {institutions &&
                                            institutions.map((institution: any) => (
                                                <option key={institution.id} value={institution.id}>
                                                    {institution.name} ({institution.type})
                                                </option>
                                            ))}
                                    </select>
                                    {errors.institution_id && <div className="invalid-feedback">{errors.institution_id}</div>}
                                </div>

                                {/* Service Code */}
                                <div className="col-md-6">
                                    <label htmlFor="service_code" className="form-label">
                                        Service Code
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.code ? 'is-invalid' : ''}`}
                                        id="service_code"
                                        placeholder="e.g. NID_NEW"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value)}
                                    />
                                    {errors.code && <div className="invalid-feedback">{errors.code}</div>}
                                </div>

                                {/* Service Price */}
                                <div className="col-md-6">
                                    <label htmlFor="service_price" className="form-label">
                                        Service Price (FCFA)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                                        id="service_price"
                                        placeholder="0.00"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                    />
                                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                                </div>

                                {/* Service Title */}
                                <div className="col-md-12">
                                    <label htmlFor="service_title" className="form-label">
                                        Service Title
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                        id="service_title"
                                        placeholder="e.g. New National ID Application"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                    />
                                    {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                                </div>

                                {/* Service Description */}
                                <div className="col-md-12">
                                    <label htmlFor="service_description" className="form-label">
                                        Description
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                        id="service_description"
                                        rows={3}
                                        placeholder="Enter service description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                    ></textarea>
                                    {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                </div>

                                {/* Buttons */}
                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        <i className={`fa ${editingService ? 'fa-save' : 'fa-plus'} me-1`}></i>
                                        {processing ? 'Saving...' : editingService ? 'Update Service' : 'Add Service'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="modal-footer border-0"></div>
                    </div>
                </div>
            </div>

            {/* Background overlay */}
            <div className="modal-backdrop fade show" onClick={() => setIsOpen(false)}></div>
        </>
    );
};

export default ServiceForm;
