import ServiceFormBuilder from '@/components/Admin/service/ServiceFormBuilder';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';
import { TableHeading } from './Layout/TableHeading';

const ServiceForm = () => {
    const { services } = usePage().props as any;
    const [selectedService, setSelectedService] = useState<any>(null);
    const [isBuilding, setIsBuilding] = useState<boolean>(false);

    const { post, delete: destroy, processing } = useForm();

    const handleBuildForm = (service: any) => {
        setSelectedService(service);
        setIsBuilding(true);
    };

    const handleSaveForm = (formData: any) => {
        router.post(
            '/admin/service-form',
            {
                service_id: selectedService.id,
                fields: formData.fields,
            },
            {
                onSuccess: () => {
                    setIsBuilding(false);
                    setSelectedService(null);
                },
            },
        );
    };

    const handleDeleteForm = (service: any) => {
        if (confirm(`Are you sure you want to delete the form configuration for ${service.title}?`)) {
            destroy(`/admin/service-form/${service.id}`);
        }
    };

    return (
        <>
            <Head title="Service Form Builder" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />

                        {isBuilding ? (
                            <ServiceFormBuilder
                                selectedService={selectedService}
                                onSave={handleSaveForm}
                                onCancel={() => setIsBuilding(false)}
                                processing={processing}
                            />
                        ) : (
                            <div className="block-rounded block">
                                <div className="block-header block-header-default">
                                    <h3 className="block-title">Service Form Configuration</h3>
                                    <div className="text-muted">
                                        <small>Configure custom forms for each service</small>
                                    </div>
                                </div>
                                <div className="block-content">
                                    <div className="table-responsive">
                                        <table className="table-striped table-vcenter table">
                                            <thead>
                                                <tr>
                                                    <th>N</th>
                                                    <th>Service</th>
                                                    <th>Code</th>
                                                    <th>Form Fields</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {services && services.length > 0 ? (
                                                    services.map((service: any, index: number) => (
                                                        <tr key={service.id}>
                                                            <td>{index + 1}</td>
                                                            <td>
                                                                <strong>{service.title}</strong>
                                                            </td>
                                                            <td>
                                                                <code>{service.code}</code>
                                                            </td>
                                                            <td>
                                                                <span className="badge text-bg-info">{service.form_fields?.length || 0} fields</span>
                                                            </td>
                                                            <td>
                                                                {service.form_fields?.length > 0 ? (
                                                                    <span className="badge text-success">Configured</span>
                                                                ) : (
                                                                    <span className="badge text-warning">Not Configured</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <div className="btn-group" role="group">
                                                                    <button
                                                                        className={`btn btn-sm ${service.form_fields?.length > 0 ? 'btn-primary' : 'btn-success'} me-1`}
                                                                        onClick={() => handleBuildForm(service)}
                                                                        title={
                                                                            service.form_fields?.length > 0
                                                                                ? 'Edit existing form configuration'
                                                                                : 'Create new form configuration'
                                                                        }
                                                                    >
                                                                        <i
                                                                            className={`fa ${service.form_fields?.length > 0 ? 'fa-edit' : 'fa-plus'}`}
                                                                        ></i>
                                                                        {service.form_fields?.length > 0 ? ' Edit Form' : ' Create Form'}
                                                                    </button>
                                                                    {service.form_fields?.length > 0 && (
                                                                        <button
                                                                            className="btn btn-sm btn-danger"
                                                                            onClick={() => handleDeleteForm(service)}
                                                                            title="Delete form configuration"
                                                                        >
                                                                            <i className="fa fa-trash"></i>
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={6} className="py-4 text-center">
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

export default ServiceForm;
