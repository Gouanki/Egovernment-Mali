import React from 'react';

type UserFormProps = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    data: any;
    setData: any;
    onSubmit: (e: React.FormEvent) => void;
    editingUser: any;
    processing: boolean;
    errors: any;
    institutions: any[];
    isManager?: boolean;
    isEmployeeForm?: boolean;
};

type UserFormData = {
    name: string;
    email: string;
    phone: string;
    role: string;
    password: string;
    institution_id: string;
    date_of_birth: string;
    gender: string;
    national_id: string;
    address: string;
    is_locked: boolean;
};

const UserForm = ({
    setIsOpen,
    data,
    setData,
    onSubmit,
    editingUser,
    processing,
    errors,
    institutions,
    isManager = false,
    isEmployeeForm = false,
}: UserFormProps) => {
    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0 bg-white shadow-lg">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">
                                <i className="fa fa-user me-2"></i> {editingUser ? 'Edit User' : 'New User'}
                            </h5>
                            <button type="button" className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
                        </div>

                        <div className="modal-body p-4">
                            <p className="mb-4 text-muted">
                                {editingUser ? 'Update the user details below.' : 'Fill in the details below to add a new user.'}
                            </p>

                            <form className="row g-3" onSubmit={onSubmit}>
                                <div className="col-md-6">
                                    <label htmlFor="user_name" className="form-label">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                        id="user_name"
                                        placeholder="Enter full name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_email" className="form-label">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        id="user_email"
                                        placeholder="Enter email address"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                    />
                                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_phone" className="form-label">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                        id="user_phone"
                                        placeholder="Enter phone number"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                    />
                                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_role" className="form-label">
                                        Role *
                                    </label>
                                    <select
                                        className={`form-select ${errors.role ? 'is-invalid' : ''}`}
                                        id="user_role"
                                        value={data.role}
                                        onChange={(e) => setData('role', e.target.value)}
                                        required
                                    >
                                        {!isEmployeeForm && <option value="citizen">Citizen</option>}
                                        <option value="agent">Agent</option>
                                        <option value="officer">Officer</option>
                                        <option value="manager">Manager</option>
                                        <option value="admin">Administrator</option>
                                        <option value="super_admin">Super Administrator</option>
                                    </select>
                                    {errors.role && <div className="invalid-feedback">{errors.role}</div>}
                                </div>

                                {!editingUser && (
                                    <div className="col-md-6">
                                        <label htmlFor="user_password" className="form-label">
                                            Password *
                                        </label>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            id="user_password"
                                            placeholder="Enter password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            required={!editingUser}
                                        />
                                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                                    </div>
                                )}

                                <div className="col-md-6">
                                    <label htmlFor="user_institution" className="form-label">
                                        Institution {isManager && <span className="text-muted">(Auto-set for managers)</span>}
                                    </label>
                                    <select
                                        className={`form-select ${errors.institution_id ? 'is-invalid' : ''}`}
                                        id="user_institution"
                                        value={data.institution_id}
                                        onChange={(e) => setData('institution_id', e.target.value)}
                                        disabled={isManager}
                                    >
                                        <option value="">Select Institution</option>
                                        {institutions &&
                                            institutions.map((institution: any) => (
                                                <option key={institution.id} value={institution.id}>
                                                    {institution.name}
                                                </option>
                                            ))}
                                    </select>
                                    {isManager && (
                                        <div className="form-text text-muted">Managers can only create users within their own institution.</div>
                                    )}
                                    {errors.institution_id && <div className="invalid-feedback">{errors.institution_id}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_date_of_birth" className="form-label">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        className={`form-control ${errors.date_of_birth ? 'is-invalid' : ''}`}
                                        id="user_date_of_birth"
                                        value={data.date_of_birth}
                                        onChange={(e) => setData('date_of_birth', e.target.value)}
                                    />
                                    {errors.date_of_birth && <div className="invalid-feedback">{errors.date_of_birth}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_gender" className="form-label">
                                        Gender
                                    </label>
                                    <select
                                        className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                                        id="user_gender"
                                        value={data.gender}
                                        onChange={(e) => setData('gender', e.target.value)}
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                    {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_national_id" className="form-label">
                                        National ID
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.national_id ? 'is-invalid' : ''}`}
                                        id="user_national_id"
                                        placeholder="Enter national ID"
                                        value={data.national_id}
                                        onChange={(e) => setData('national_id', e.target.value)}
                                    />
                                    {errors.national_id && <div className="invalid-feedback">{errors.national_id}</div>}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="user_address" className="form-label">
                                        Address
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                                        id="user_address"
                                        placeholder="Enter address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                    />
                                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                                </div>

                                {/* Account Lock Status - Only for government workers */}
                                {data.role !== 'citizen' && (
                                    <div className="col-md-6">
                                        <div className="form-check">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id="is_locked"
                                                checked={data.is_locked || false}
                                                onChange={(e) => setData('is_locked', e.target.checked)}
                                            />
                                            <label className="form-check-label" htmlFor="is_locked">
                                                Account Locked (Admin can unlock)
                                            </label>
                                        </div>
                                    </div>
                                )}

                                <div className="col-12 mt-3 text-end">
                                    <button type="button" className="btn btn-secondary me-2" onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={processing}>
                                        <i className={`fa ${editingUser ? 'fa-save' : 'fa-plus'} me-1`}></i>
                                        {processing ? 'Saving...' : editingUser ? 'Update User' : 'Add User'}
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

export default UserForm;
