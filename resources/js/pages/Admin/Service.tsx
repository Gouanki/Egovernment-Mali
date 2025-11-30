import ServiceForm from '@/components/Admin/service/ServiceForm';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { ServiceHeading } from './Layout/TableHeadings/ServiceHeading';

const Service = () => {
    const { services, serviceCategories, institutions } = usePage().props as any;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [editingService, setEditingService] = useState<any>(null);
    const [search, setSearch] = useState<string>('');
    const [filteredServices, setFilteredServices] = useState(services);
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
        service_category_id: '',
        institution_id: '',
        code: '',
        title: '',
        description: '',
        price: '',
        subcategories: null,
        subcategory_pricing: null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingService) {
            put(`/admin/services/${editingService.id}`, {
                onSuccess: () => {
                    setIsOpen(false);
                    setEditingService(null);
                    reset();
                },
            });
        } else {
            post('/admin/services', {
                onSuccess: () => {
                    setIsOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (service: any) => {
        setEditingService(service);
        setData({
            service_category_id: service.service_category_id,
            institution_id: service.institution_id || '',
            code: service.code,
            title: service.title,
            description: service.description || '',
            price: service.price || '',
            subcategories: service.subcategories || null,
            subcategory_pricing: service.subcategory_pricing || null,
        });
        setIsOpen(true);
    };

    const handleDelete = (service: any) => {
        if (confirm('Are you sure you want to delete this service?')) {
            destroy(`/admin/services/${service.id}`);
        }
    };

    const handleAddNew = () => {
        setEditingService(null);
        setSearch('');
        reset();
        setIsOpen(true);
    };

    // Filter services based on search query
    useEffect(() => {
        const query = search.toLowerCase();
        if (query.length >= 3) {
            setFilteredServices(
                services.filter(
                    (service: any) =>
                        service.code.toLowerCase().includes(query) ||
                        service.title.toLowerCase().includes(query) ||
                        (service.service_category?.name && service.service_category.name.toLowerCase().includes(query)),
                ),
            );
        } else {
            setFilteredServices(services);
        }
    }, [search, services]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    return (
        <>
            <Head title="Services" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <ServiceHeading />

                        {isOpen ? (
                            <ServiceForm
                                setIsOpen={setIsOpen}
                                data={data}
                                setData={setData}
                                onSubmit={handleSubmit}
                                editingService={editingService}
                                serviceCategories={serviceCategories}
                                institutions={institutions}
                                processing={processing}
                                errors={errors}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">Services List</h3>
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
                                            <i className="fa fa-plus me-1"></i> Add Service
                                        </button>
                                    </div>
                                </div>
                                <div className="block-content">
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>N</th>
                                                    <th>Code</th>
                                                    <th>Title</th>
                                                    <th>Category</th>
                                                    <th className="text-center">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredServices && filteredServices.length > 0 ? (
                                                    filteredServices.map((service: any, index: number) => (
                                                        <tr key={service.id}>
                                                            <td>{index + 1}</td>
                                                            <td>
                                                                <strong>{service.code}</strong>
                                                            </td>
                                                            <td>{service.title}</td>
                                                            <td>{service.service_category?.name || 'N/A'}</td>
                                                            <td className="text-center">
                                                                <button className="btn btn-sm btn-primary me-1" onClick={() => handleEdit(service)}>
                                                                    <i className="fa fa-edit"></i> Edit
                                                                </button>
                                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(service)}>
                                                                    <i className="fa fa-trash"></i> Delete
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={5} className="py-4 text-center">
                                                            <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                            <p className="text-muted">No services found</p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default Service;
