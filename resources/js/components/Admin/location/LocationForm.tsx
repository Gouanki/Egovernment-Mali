import React from 'react';

type LocationFormProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    data: any;
    setData: any;
    onSubmit: (e: React.FormEvent) => void;
    editingLocation: any;
    processing: boolean;
    errors: any;
    allLocations: any[];
};

const LocationForm = ({ setIsOpen, data, setData, onSubmit, editingLocation, processing, errors, allLocations }: LocationFormProps) => {
    // Filter available parent locations based on type hierarchy
    const getAvailableParents = () => {
        if (!allLocations) return [];

        const typeHierarchy = { region: 1, cercle: 2, commune: 3, quartier: 4 };
        const currentLevel = typeHierarchy[data.type as keyof typeof typeHierarchy] || 0;

        return allLocations.filter((location: any) => {
            const parentLevel = typeHierarchy[location.type as keyof typeof typeHierarchy] || 0;
            return parentLevel < currentLevel && location.id !== editingLocation?.id;
        });
    };

    const availableParents = getAvailableParents();

    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-map-marker me-2"></i> {editingLocation ? 'Edit Location' : 'New Location'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">
                                {editingLocation ? 'Update the location details below.' : 'Fill in the details below to add a new location.'}
                            </p>

                            <form className="row g-3" onSubmit={onSubmit}>
                                <div className="col-md-6">
                                    <label htmlFor="location_name" className="form-label">
                                        Location Name *
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                        id="location_name"
                                        placeholder="Enter location name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="location_type" className="form-label">
                                        Location Type *
                                    </label>
                                    <select
                                        className={`form-select ${errors.type ? 'is-invalid' : ''}`}
                                        id="location_type"
                                        value={data.type}
                                        onChange={(e) => setData('type', e.target.value)}
                                        required
                                    >
                                        <option value="region">Region</option>
                                        <option value="cercle">Cercle</option>
                                        <option value="commune">Commune</option>
                                        <option value="quartier">Quartier</option>
                                    </select>
                                    {errors.type && <div className="invalid-feedback">{errors.type}</div>}
                                    <div className="form-text">
                                        <small className="text-muted">
                                            Location types must follow hierarchy: Region → Cercle → Commune → Quartier
                                        </small>
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <label htmlFor="location_parent" className="form-label">
                                        Parent Location
                                    </label>
                                    <select
                                        className={`form-select ${errors.parent_id ? 'is-invalid' : ''}`}
                                        id="location_parent"
                                        value={data.parent_id}
                                        onChange={(e) => setData('parent_id', e.target.value)}
                                        disabled={availableParents.length === 0}
                                    >
                                        <option value="">
                                            {availableParents.length === 0 ? 'No parent locations available' : 'Select Parent Location'}
                                        </option>
                                        {availableParents.map((location: any) => (
                                            <option key={location.id} value={location.id}>
                                                {location.name} ({location.type})
                                            </option>
                                        ))}
                                    </select>
                                    {errors.parent_id && <div className="invalid-feedback">{errors.parent_id}</div>}
                                    <div className="form-text">
                                        <small className="text-muted">Only locations of higher hierarchy levels can be selected as parents</small>
                                    </div>
                                </div>

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        <i className={`fa ${editingLocation ? 'fa-save' : 'fa-plus'} me-1`}></i>
                                        {processing ? 'Saving...' : editingLocation ? 'Update Location' : 'Add Location'}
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

export default LocationForm;
