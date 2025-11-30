import UserForm from '@/components/Admin/user/UserForm';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { TableHeading } from './Layout/TableHeading';

const User = () => {
    const { users, institutions, auth } = usePage().props as any;
    const isManager = auth?.user?.role === 'manager';
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [editingUser, setEditingUser] = useState<any>(null);
    const [search, setSearch] = useState<string>('');
    const [filterusers, setFilterUsers] = useState(users.data);
    const SearchRef = useRef<HTMLInputElement>(null);
    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        errors,
        reset,
    } = useForm({
        name: '',
        email: '',
        phone: '',
        role: 'citizen',
        password: '',
        institution_id: '',
        date_of_birth: '',
        gender: '',
        national_id: '',
        address: '',
        is_locked: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(editingUser);
        if (editingUser) {
            put(`/admin/users/${editingUser.id}`, {
                onSuccess: () => {
                    setIsOpen(false);
                    setEditingUser(null);
                    reset();
                },
            });
        } else {
            post('/admin/users', {
                onSuccess: () => {
                    setIsOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (user: any) => {
        setEditingUser(user);
        setData({
            name: user.name,
            email: user.email,
            phone: user.phone || '',
            role: user.role,
            password: '',
            institution_id: user.institution_id || '',
            date_of_birth: user.date_of_birth || '',
            gender: user.gender || '',
            national_id: user.national_id || '',
            address: user.address || '',
            is_locked: user.is_locked || false,
        });
        setIsOpen(true);
    };

    const handleDelete = (user: any) => {
        if (confirm('Are you sure you want to delete this user?')) {
            destroy(`/admin/users/${user.id}`);
        }
    };

    const handleAddNew = () => {
        setEditingUser(null);
        setSearch('');
        reset();

        // For managers, automatically set their institution
        if (isManager && institutions && institutions.length > 0) {
            setData('institution_id', institutions[0].id);
        }

        setIsOpen(true);
    };
    const userRoleStyle = (role: string) => {
        switch (role) {
            case 'admin':
                return 'text-primary';
            case 'officer':
                return 'text-info';
            case 'agent':
                return 'text-warning';
            default:
                return 'text-secondary';
        }
    };
    // Filter users based on search query
    useEffect(() => {
        const query = search.toLowerCase();
        if (query.length >= 3) {
            setFilterUsers(
                filterusers.filter(
                    (user: any) =>
                        user.name.toLowerCase().includes(query) ||
                        user.email.toLowerCase().includes(query) ||
                        user.role.toLowerCase().includes(query) ||
                        (user.institution?.name && user.institution.name.toLowerCase().includes(query)) ||
                        (user.phone && user.phone.toLowerCase().includes(query)),
                ),
            );
        } else {
            setFilterUsers(users.data);
        }
    }, [search, users.data]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    return (
        <>
            <Head title="User Management" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />

                        {isOpen ? (
                            <UserForm
                                setIsOpen={setIsOpen}
                                data={data}
                                setData={setData}
                                onSubmit={handleSubmit}
                                editingUser={editingUser}
                                processing={processing}
                                errors={errors}
                                institutions={institutions}
                                isManager={isManager}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">User Management</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="search-bar">
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Search..."
                                                    aria-label="Search"
                                                    aria-describedby="search-addon"
                                                    onChange={(e) => setSearch(e.target.value)}
                                                    ref={SearchRef}
                                                />
                                                <button className="btn btn-outline-secondary" type="button">
                                                    <IoSearch />
                                                </button>
                                            </div>
                                        </div>

                                        <button onClick={handleAddNew} type="button" className="btn btn-alt-primary">
                                            <i className="fa fa-plus me-1"></i> Add User
                                        </button>
                                    </div>
                                </div>
                                <div className="block-content">
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>N</th>
                                                    <th>Name</th>
                                                    <th>Email</th>
                                                    <th>Role</th>
                                                    <th>Institution</th>
                                                    <th>Phone</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filterusers && filterusers.length > 0 ? (
                                                    filterusers.map((user: any, index: number) => (
                                                        <tr key={user.id}>
                                                            <td>{(users.current_page - 1) * users.per_page + index + 1}</td>
                                                            <td>
                                                                <strong>{user.name}</strong>
                                                            </td>
                                                            <td>{user.email}</td>
                                                            <td>
                                                                <span className={`badge ${userRoleStyle(user.role)}`}>{user.role}</span>
                                                            </td>
                                                            <td>{user.institution?.name || 'N/A'}</td>
                                                            <td>{user.phone || 'N/A'}</td>
                                                            <td className="text-center">
                                                                <div className="btn-group" role="group">
                                                                    <button className="btn btn-sm btn-primary me-1" onClick={() => handleEdit(user)}>
                                                                        <i className="fa fa-edit"></i> Edit
                                                                    </button>

                                                                    {/* Account Status for Government Workers */}
                                                                    {user.role !== 'citizen' && (
                                                                        <>
                                                                            {user.is_locked ? (
                                                                                <button
                                                                                    className="btn btn-sm btn-warning me-1"
                                                                                    onClick={() => {
                                                                                        if (confirm('Unlock this account?')) {
                                                                                            post(`/admin/users/${user.id}/unlock`);
                                                                                        }
                                                                                    }}
                                                                                >
                                                                                    <i className="fa fa-unlock"></i> Unlock
                                                                                </button>
                                                                            ) : (
                                                                                <span className="badge bg-success me-1">Active</span>
                                                                            )}
                                                                        </>
                                                                    )}

                                                                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user)}>
                                                                        <i className="fa fa-trash"></i> Delete
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={7} className="py-4 text-center">
                                                            <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                            <p className="text-muted">No users found</p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Pagination */}
                                    {users && users.last_page > 1 && (
                                        <div className="d-flex justify-content-center mt-3">
                                            <nav>
                                                <ul className="pagination">
                                                    {users.links.map((link: any, index: number) => (
                                                        <li
                                                            key={index}
                                                            className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}
                                                        >
                                                            <a
                                                                className="page-link"
                                                                href={link.url || '#'}
                                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                                            />
                                                        </li>
                                                    ))}
                                                </ul>
                                            </nav>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default User;
