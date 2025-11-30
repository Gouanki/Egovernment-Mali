import LocationForm from '@/components/Admin/location/LocationForm';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { LocationHeading } from './Layout/TableHeadings/LocationHeading';

const Location = () => {
    const { locations, allLocations } = usePage().props as any;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [editingLocation, setEditingLocation] = useState<any>(null);
    const [deleteError, setDeleteError] = useState<string>('');
    const [search, setSearch] = useState<string>('');
    const [filteredLocations, setFilteredLocations] = useState(locations.data);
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
        type: 'region',
        parent_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingLocation) {
            put(`/admin/locations/${editingLocation.id}`, {
                onSuccess: () => {
                    setIsOpen(false);
                    setEditingLocation(null);
                    reset();
                },
            });
        } else {
            post('/admin/locations', {
                onSuccess: () => {
                    setIsOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (location: any) => {
        setEditingLocation(location);
        setData({
            name: location.name,
            type: location.type,
            parent_id: location.parent_id || '',
        });
        setIsOpen(true);
    };

    const handleDelete = (location: any) => {
        setDeleteError('');
        if (confirm('Are you sure you want to delete this location?')) {
            destroy(`/admin/locations/${location.id}`, {
                onError: (errors: any) => {
                    setDeleteError(errors.error || 'Failed to delete location');
                },
            });
        }
    };

    const handleAddNew = () => {
        setEditingLocation(null);
        setSearch('');
        reset();
        setIsOpen(true);
    };

    // Filter locations based on search query
    useEffect(() => {
        const query = search.toLowerCase();
        if (query.length >= 3) {
            setFilteredLocations(
                locations.data.filter(
                    (location: any) =>
                        location.name.toLowerCase().includes(query) ||
                        location.type.toLowerCase().includes(query) ||
                        (location.parent?.name && location.parent.name.toLowerCase().includes(query)) ||
                        (location.full_path && location.full_path.toLowerCase().includes(query)),
                ),
            );
        } else {
            setFilteredLocations(locations.data);
        }
    }, [search, locations.data]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    const getTypeBadgeClass = (type: string) => {
        switch (type) {
            case 'region':
                return 'primary';
            case 'cercle':
                return 'info';
            case 'commune':
                return 'warning';
            case 'quartier':
                return 'secondary';
            default:
                return 'secondary';
        }
    };

    return (
        <>
            <Head title="Location Management" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <LocationHeading />

                        {isOpen ? (
                            <LocationForm
                                setIsOpen={setIsOpen}
                                data={data}
                                setData={setData}
                                onSubmit={handleSubmit}
                                editingLocation={editingLocation}
                                processing={processing}
                                errors={errors}
                                allLocations={allLocations}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">Location Management</h3>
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
                                            <i className="fa fa-plus me-1"></i> Add Location
                                        </button>
                                    </div>
                                </div>
                                {deleteError && (
                                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                        <i className="fa fa-exclamation-triangle me-2"></i>
                                        {deleteError}
                                        <button type="button" className="btn-close" onClick={() => setDeleteError('')}></button>
                                    </div>
                                )}
                                <div className="block-content">
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>N</th>
                                                    <th>Name</th>
                                                    <th>Type</th>
                                                    <th>Parent Location</th>
                                                    <th>Full Path</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredLocations && filteredLocations.length > 0 ? (
                                                    filteredLocations.map((location: any, index: number) => (
                                                        <tr key={location.id}>
                                                            <td>{(locations.current_page - 1) * locations.per_page + index + 1}</td>
                                                            <td>
                                                                <strong>{location.name}</strong>
                                                            </td>
                                                            <td>
                                                                <span className={`badge text-bg-${getTypeBadgeClass(location.type)}`}>
                                                                    {location.type.charAt(0).toUpperCase() + location.type.slice(1)}
                                                                </span>
                                                            </td>
                                                            <td>{location.parent?.name || 'Root Level'}</td>
                                                            <td>
                                                                <small className="text-muted">{location.full_path}</small>
                                                            </td>
                                                            <td className="text-center">
                                                                <button className="btn btn-sm btn-primary me-1" onClick={() => handleEdit(location)}>
                                                                    <i className="fa fa-edit"></i> Edit
                                                                </button>
                                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(location)}>
                                                                    <i className="fa fa-trash"></i> Delete
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={6} className="py-4 text-center">
                                                            <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                            <p className="text-muted">No locations found</p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Pagination */}
                                    {locations && locations.last_page > 1 && (
                                        <div className="d-flex justify-content-center mt-3">
                                            <nav>
                                                <ul className="pagination">
                                                    {locations.links.map((link: any, index: number) => (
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

export default Location;
