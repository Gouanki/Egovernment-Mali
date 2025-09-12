import { useState } from 'react';

type FormField = {
    id: number;
    label: string;
    type: 'text' | 'textarea' | 'number' | 'date' | 'select' | 'file' | 'boolean';
    options?: string[];
    required: boolean;
    order: number;
};

type ServiceFormBuilderProps = {
    selectedService: any;
    onSave: (formData: { fields: FormField[] }) => void;
    onCancel: () => void;
    processing: boolean;
};

const ServiceFormBuilder = ({ selectedService, onSave, onCancel, processing }: ServiceFormBuilderProps) => {
    // Initialize fields from existing service form data if available
    const [fields, setFields] = useState<FormField[]>(() => {
        if (selectedService?.form_fields) {
            return selectedService.form_fields.map((field: any, index: number) => ({
                id: field.id || Date.now() + index,
                label: field.label,
                type: field.type,
                options: field.options,
                required: field.required,
                order: field.order,
            }));
        }
        return [];
    });

    const [currentField, setCurrentField] = useState<Partial<FormField>>({
        type: 'text',
        required: true,
        order: fields.length,
    });

    const addField = () => {
        if (currentField.label && currentField.label.trim() !== '') {
            const newField: FormField = {
                id: Date.now(),
                label: currentField.label.trim(),
                type: currentField.type || 'text',
                options: currentField.options,
                required: currentField.required || false,
                order: fields.length,
            };
            setFields([...fields, newField]);
            setCurrentField({
                type: 'text',
                required: true,
                order: fields.length + 1,
                label: '', // Clear the label after adding
            });
        }
    };

    const removeField = (id: number) => {
        setFields(fields.filter((field) => field.id !== id));
    };

    const handleSaveForm = () => {
        if (fields.length === 0) {
            alert('Please add at least one field to the form');
            return;
        }

        onSave({ fields });
    };

    return (
        <div className="container-fluid">
            {/* Service Header */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header">
                            <h5 className="card-title mb-0">
                                <i className="fa fa-cogs me-2"></i> Service Form Builder
                            </h5>
                            <div className="card-subtitle">
                                Building form for: <strong>{selectedService.title}</strong> ({selectedService.code})
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="text-muted">
                                    <small>Configure the application form fields for this service</small>
                                </div>
                                <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
                                    <i className="fa fa-arrow-left me-1"></i> Back to Services
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Form Builder Panel */}
                <div className="col-md-4">
                    <div className="card">
                        <div className="card-header">
                            <h6 className="card-title mb-0">Add Form Field</h6>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Field Label</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={currentField.label || ''}
                                    onChange={(e) => setCurrentField({ ...currentField, label: e.target.value })}
                                    placeholder="e.g. Full Name"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Field Type</label>
                                <select
                                    className="form-select"
                                    value={currentField.type}
                                    onChange={(e) => setCurrentField({ ...currentField, type: e.target.value as any })}
                                >
                                    <option value="text">Text</option>
                                    <option value="textarea">Textarea</option>
                                    <option value="number">Number</option>
                                    <option value="date">Date</option>
                                    <option value="select">Select</option>
                                    <option value="file">File Upload</option>
                                    <option value="boolean">Yes/No</option>
                                </select>
                            </div>

                            {currentField.type === 'select' && (
                                <div className="mb-3">
                                    <label className="form-label">Options (comma separated)</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        placeholder="Option 1, Option 2, Option 3"
                                        value={currentField.options?.join(', ') || ''}
                                        onChange={(e) =>
                                            setCurrentField({
                                                ...currentField,
                                                options: e.target.value
                                                    .split(',')
                                                    .map((opt) => opt.trim())
                                                    .filter((opt) => opt !== ''),
                                            })
                                        }
                                    />
                                </div>
                            )}

                            <div className="mb-3">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={currentField.required || false}
                                        onChange={(e) => setCurrentField({ ...currentField, required: e.target.checked })}
                                    />
                                    <label className="form-check-label">Required Field</label>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="btn btn-primary w-100"
                                onClick={addField}
                                disabled={!currentField.label || currentField.label.trim() === ''}
                            >
                                <i className="fa fa-plus me-1"></i> Add Field
                            </button>
                        </div>
                    </div>
                </div>

                {/* Form Preview Panel */}
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h6 className="card-title mb-0">Form Preview</h6>
                            <button
                                type="button"
                                className="btn btn-success btn-sm"
                                onClick={handleSaveForm}
                                disabled={fields.length === 0 || processing}
                            >
                                <i className="fa fa-save me-1"></i> {processing ? 'Saving...' : 'Save Form'}
                            </button>
                        </div>
                        <div className="card-body">
                            <form>
                                {fields.map((field, index) => (
                                    <div key={field.id} className="mb-3">
                                        <label className="form-label">
                                            {field.label}
                                            {field.required && <span className="text-danger">*</span>}
                                        </label>

                                        {field.type === 'text' && (
                                            <input type="text" className="form-control" placeholder={`Enter ${field.label.toLowerCase()}`} />
                                        )}

                                        {field.type === 'textarea' && (
                                            <textarea className="form-control" rows={3} placeholder={`Enter ${field.label.toLowerCase()}`}></textarea>
                                        )}

                                        {field.type === 'number' && <input type="number" className="form-control" placeholder="Enter number" />}

                                        {field.type === 'date' && <input type="date" className="form-control" />}

                                        {field.type === 'select' && (
                                            <select className="form-select">
                                                <option value="">Select {field.label.toLowerCase()}</option>
                                                {field.options?.map((option, idx) => (
                                                    <option key={idx} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        )}

                                        {field.type === 'file' && <input type="file" className="form-control" />}

                                        {field.type === 'boolean' && (
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" />
                                                <label className="form-check-label">{field.label}</label>
                                            </div>
                                        )}

                                        <button type="button" className="btn btn-sm btn-outline-danger mt-1" onClick={() => removeField(field.id)}>
                                            <i className="fa fa-trash"></i> Remove
                                        </button>
                                    </div>
                                ))}

                                {fields.length === 0 && (
                                    <div className="py-5 text-center text-muted">
                                        <i className="fa fa-plus-circle fa-3x mb-3"></i>
                                        <h5>No fields added yet</h5>
                                        <p>Add form fields using the panel on the left to see the preview</p>
                                    </div>
                                )}

                                {fields.length > 0 && (
                                    <div className="mt-4">
                                        <button type="submit" className="btn btn-primary">
                                            <i className="fa fa-paper-plane me-1"></i> Submit Application
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceFormBuilder;
