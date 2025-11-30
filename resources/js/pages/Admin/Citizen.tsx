import { Head, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { CitizenHeading } from './Layout/TableHeadings/CitizenHeading';

const Citizen = () => {
    const { users } = usePage().props as any;
    const [search, setSearch] = useState<string>('');
    const [filterusers, setFilterUsers] = useState(users.data);
    const SearchRef = useRef<HTMLInputElement>(null);

    const handleDelete = (user: any) => {
        if (confirm('Are you sure you want to delete this citizen account? This action cannot be undone.')) {
            // the DELETE request to the server
            fetch(`/admin/citizens/${user.id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            }).then(() => {
                // reload the page after deletion
                window.location.reload();
            });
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
            <Head title="Citizen Management" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <CitizenHeading />

                        <div className="block-rounded block">
                            <div className="block-header block-header-default">
                                <h3 className="block-title">Citizen Management</h3>
                                <div className="flex items-center gap-2">
                                    <div className="search-bar">
                                        <div className="input-group">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search citizens..."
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
                                                <th>Phone</th>
                                                <th>Registration Date</th>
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
                                                        <td>{user.phone || 'N/A'}</td>
                                                        <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                                        <td className="text-center">
                                                            <div className="btn-group" role="group">
                                                                <button
                                                                    className="btn btn-sm btn-info me-1"
                                                                    onClick={() => {
                                                                        // Simple alert with user info for viewing
                                                                        alert(
                                                                            `Citizen Details:\n\nName: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone || 'Not provided'}\nRegistration: ${new Date(user.created_at).toLocaleDateString()}\nLast Updated: ${new Date(user.updated_at).toLocaleDateString()}`,
                                                                        );
                                                                    }}
                                                                >
                                                                    <i className="fa fa-eye"></i> View Info
                                                                </button>

                                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user)}>
                                                                    <i className="fa fa-trash"></i> Delete Account
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className="py-4 text-center">
                                                        <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                        <p className="text-muted">No citizens found</p>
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
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default Citizen;
