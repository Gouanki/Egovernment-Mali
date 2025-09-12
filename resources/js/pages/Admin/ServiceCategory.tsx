import ServiceCategoryForm from '@/components/Admin/serviceCategory/ServiceCategoryForm';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { IoSearch } from 'react-icons/io5';
import Layout from './Layout/Layout';
import { TableHeading } from './Layout/TableHeading';

const ServiceCategory = () => {
    const { serviceCategories } = usePage().props as any;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);
    const [search, setSearch] = useState<string>('');
    const [filteredCategories, setFilteredCategories] = useState(serviceCategories);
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
        description: '',
        photo: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', data.description);

        if (data.photo) {
            formData.append('photo', data.photo);
        }

        const options = {
            onSuccess: () => {
                setIsOpen(false);
                setEditingCategory(null);
                reset();
            },
        };

        if (editingCategory) {
            router.put(`/admin/service-categories/${editingCategory.id}`, formData, options);
        } else {
            router.post('/admin/service-categories', formData, options);
        }
    };

    const handleEdit = (category: any) => {
        setEditingCategory(category);
        setData({
            name: category.name,
            description: category.description || '',
            photo: null,
        });
        setIsOpen(true);
    };

    const handleDelete = (category: any) => {
        if (confirm('Are you sure you want to delete this service category?')) {
            destroy(`/admin/service-categories/${category.id}`);
        }
    };

    const handleAddNew = () => {
        setEditingCategory(null);
        setSearch('');
        reset();
        setIsOpen(true);
    };

    // Filter categories based on search query
    useEffect(() => {
        const query = search.toLowerCase();
        if (query.length >= 3) {
            setFilteredCategories(
                serviceCategories.filter(
                    (category: any) =>
                        category.name.toLowerCase().includes(query) || (category.description && category.description.toLowerCase().includes(query)),
                ),
            );
        } else {
            setFilteredCategories(serviceCategories);
        }
    }, [search, serviceCategories]);

    // Focus on search input when component mounts
    useEffect(() => {
        if (SearchRef.current) {
            SearchRef.current.focus();
        }
    }, []);

    return (
        <>
            <Head title="Service Categories" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />

                        {isOpen ? (
                            <ServiceCategoryForm
                                setIsOpen={setIsOpen}
                                data={data}
                                setData={setData}
                                onSubmit={handleSubmit}
                                editingCategory={editingCategory}
                                processing={processing}
                                errors={errors}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">Service Categories</h3>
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
                                            <i className="fa fa-plus me-1"></i> Add Category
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
                                                    <th>Description</th>
                                                    <th>Services Count</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredCategories && filteredCategories.length > 0 ? (
                                                    filteredCategories.map((category: any, index: number) => (
                                                        <tr key={category.id}>
                                                            <td>{index + 1}</td>
                                                            <td>
                                                                <strong>{category.name}</strong>
                                                            </td>
                                                            <td>{category.description || 'N/A'}</td>
                                                            <td>{category.services_count || 0}</td>
                                                            <td>
                                                                <button className="btn btn-sm btn-primary me-1" onClick={() => handleEdit(category)}>
                                                                    <i className="fa fa-edit"></i> Edit
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-danger"
                                                                    onClick={() => handleDelete(category)}
                                                                    disabled={category.services_count > 0}
                                                                >
                                                                    <i className="fa fa-trash"></i> Delete
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={5} className="py-4 text-center">
                                                            <i className="fa fa-inbox fa-2x mb-2 text-muted"></i>
                                                            <p className="text-muted">No service categories found</p>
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

export default ServiceCategory;
