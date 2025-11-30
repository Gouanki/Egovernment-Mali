import InstitutionForm from '@/components/Admin/institution/InstitutionForm';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { InstitutionHeading } from './Layout/TableHeadings/InstitutionHeading';

const Institution = () => {
    const { institutions, locations } = usePage().props as any;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [editingInstitution, setEditingInstitution] = useState<any>(null);
    const [search, setSearch] = useState<string>('');
    const [filteredInstitutions, setFilteredInstitutions] = useState(institutions.data);
    const SearchRef = useRef<HTMLInputElement>(null);
    // users count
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
        type: 'local',
        location_id: '',
        address: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingInstitution) {
            put(`/admin/institutions/${editingInstitution.id}`, {
                onSuccess: () => {
                    setIsOpen(false);
                    setEditingInstitution(null);
                    reset();
                },
            });
        } else {
            post('/admin/institutions', {
                onSuccess: () => {
                    setIsOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (institution: any) => {
        setEditingInstitution(institution);
        setData({
            name: institution.name,
            type: institution.type,
            location_id: institution.location_id || '',
            address: institution.address || '',
        });
        setIsOpen(true);
    };

    const handleDelete = (institution: any) => {
        if (confirm('Are you sure you want to delete this institution?')) {
            destroy(`/admin/institutions/${institution.id}`, {
                onError: (errors: any) => {
                    alert('Cannot delete institution: ' + (errors.error || 'It may have associated users.'));
                },
            });
        }
    };

    const handleAddNew = () => {
        setEditingInstitution(null);
        setSearch('');
        reset();
        setIsOpen(true);
    };

    // Filter institutions based on search query
    useEffect(() => {
        const query = search.toLowerCase();
        if (query.length >= 3) {
            setFilteredInstitutions(
                institutions.data.filter(
                    (institution: any) =>
                        institution.name.toLowerCase().includes(query) ||
                        institution.type.toLowerCase().includes(query) ||
                        (institution.location?.name && institution.location.name.toLowerCase().includes(query)) ||
                        (institution.address && institution.address.toLowerCase().includes(query)),
                ),
            );
        } else {
            setFilteredInstitutions(institutions.data);
        }
    }, [search, institutions.data]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    const getTypeBadgeClass = (type: string) => {
        switch (type) {
            case 'national':
                return 'primary';
            case 'regional':
                return 'info';
            case 'local':
                return 'warning';
            default:
                return 'secondary';
        }
    };

    return (
        <>
            <Head title="Institution Management" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <InstitutionHeading />

                        {isOpen ? (
                            <InstitutionForm
                                setIsOpen={setIsOpen}
                                data={data}
                                setData={setData}
                                onSubmit={handleSubmit}
                                editingInstitution={editingInstitution}
                                processing={processing}
                                errors={errors}
                                locations={locations}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">Institution Management</h3>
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
                                            <i className="fa fa-building me-1"></i> Add Institution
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
                                                    <th>Type</th>
                                                    <th>Location</th>
                                                    <th>Address</th>
                                                    <th>Users Count</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredInstitutions && filteredInstitutions.length > 0 ? (
                                                    filteredInstitutions.map((institution: any, index: number) => (
                                                        <tr key={institution.id}>
                                                            <td>{(institutions.current_page - 1) * institutions.per_page + index + 1}</td>
                                                            <td>
                                                                <strong>{institution.name}</strong>
                                                            </td>
                                                            <td>
                                                                <span className={`badge text-bg-${getTypeBadgeClass(institution.type)}`}>
                                                                    {institution.type}
                                                                </span>
                                                            </td>
                                                            <td>{institution.location?.name || 'N/A'}</td>
                                                            <td>
                                                                <small className="text-dark">{institution.address || 'N/A'}</small>
                                                            </td>
                                                            <td>
                                                                <span className="badge rounded-pill text-bg-dark">
                                                                    {`${institution.users.length} users` || 0}
                                                                </span>
                                                            </td>
                                                            <td className="text-center">
                                                                <button
                                                                    className="btn btn-sm btn-primary me-1"
                                                                    onClick={() => handleEdit(institution)}
                                                                >
                                                                    <i className="fa fa-edit"></i> Edit
                                                                </button>
                                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(institution)}>
                                                                    <i className="fa fa-trash"></i> Delete
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={7} className="py-4 text-center">
                                                            <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                            <p className="text-muted">No institutions found</p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Pagination */}
                                    {institutions && institutions.last_page > 1 && (
                                        <div className="d-flex justify-content-center mt-3">
                                            <nav>
                                                <ul className="pagination">
                                                    {institutions.links.map((link: any, index: number) => (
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

export default Institution;
