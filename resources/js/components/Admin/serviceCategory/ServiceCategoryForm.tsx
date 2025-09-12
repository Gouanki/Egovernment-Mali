import React from 'react';

type ServiceCategoryFormProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    data: any;
    setData: any;
    onSubmit: (e: React.FormEvent) => void;
    editingCategory: any;
    processing: boolean;
    errors: any;
};

const ServiceCategoryForm = ({ setIsOpen, data, setData, onSubmit, editingCategory, processing, errors }: ServiceCategoryFormProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-folder me-2"></i> {editingCategory ? 'Edit Service Category' : 'New Service Category'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">
                                {editingCategory ? 'Update the category details below.' : 'Fill in the details below to add a new service category.'}
                            </p>

                            <form className="row g-3" onSubmit={onSubmit}>
                                <div className="col-md-12">
                                    <label htmlFor="category_name" className="form-label">
                                        Category Name
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                        id="category_name"
                                        placeholder="e.g. Identity Services"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                    />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="category_description" className="form-label">
                                        Description
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                        id="category_description"
                                        rows={3}
                                        placeholder="Enter category description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                    ></textarea>
                                    {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="category_photo" className="form-label">
                                        Category Photo
                                    </label>
                                    <input
                                        type="file"
                                        className={`form-control ${errors.photo ? 'is-invalid' : ''}`}
                                        id="category_photo"
                                        accept="image/*"
                                        onChange={(e) => setData('photo', e.target.files?.[0] || null)}
                                    />
                                    <div className="form-text">
                                        Upload a photo for this service category (JPEG, PNG, JPG, GIF - Max 2MB)
                                    </div>
                                    {errors.photo && <div className="invalid-feedback">{errors.photo}</div>}
                                    {editingCategory?.photo && (
                                        <div className="mt-2">
                                            <small className="text-muted">Current photo will be replaced if you upload a new one.</small>
                                        </div>
                                    )}
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        <i className={`fa ${editingCategory ? 'fa-save' : 'fa-plus'} me-1`}></i>
                                        {processing ? 'Saving...' : editingCategory ? 'Update Category' : 'Add Category'}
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

export default ServiceCategoryForm;
