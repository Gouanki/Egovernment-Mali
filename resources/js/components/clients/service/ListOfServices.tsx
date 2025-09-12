type Service = {
    id: number;
    title: string;
    code: string;
    description: string;
    service_category: {
        id: number;
        name: string;
    };
    institution?: {
        id: number;
        name: string;
    };
    price?: number;
    has_form: boolean;
    form_fields_count: number;
};

type ServiceCategory = {
    id: number;
    name: string;
    description: string;
};

type ListOfServicesProps = {
    services: Service[];
    serviceCategories: ServiceCategory[];
    isModalOpen: boolean;
    setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedService: Service | null;
    setSelectedService: React.Dispatch<React.SetStateAction<Service | null>>;
};

function ListOfServices({ services, serviceCategories, isModalOpen, setIsModalOpen, selectedService, setSelectedService }: ListOfServicesProps) {
    // Group services by category
    const servicesByCategory = serviceCategories
        .map((category) => ({
            ...category,
            services: services.filter((service) => service.service_category?.id === category.id),
        }))
        .filter((category) => category.services.length > 0);

    const handleServiceClick = (service: Service) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    return (
        <>
            <div className={`my-7 flex min-h-auto items-start justify-center bg-gray-50`}>
                <div className="mt-10 w-full max-w-6xl rounded-lg bg-white p-6 shadow-md">
                    <h1 className="mb-4 text-3xl font-bold text-gray-800">🏛️ Government Services</h1>
                    <p className="mb-6 text-gray-600">Here you can find a list of all available government services.</p>

                    {servicesByCategory.length > 0 ? (
                        <div className="space-y-8">
                            {servicesByCategory.map((category) => (
                                <div key={category.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                                    <h2 className="mb-4 flex items-center text-2xl font-semibold text-gray-700">
                                        <span className="mr-2">📋</span>
                                        {category.name}
                                    </h2>
                                    <p className="mb-4 text-gray-600">{category.description}</p>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {category.services.map((service) => (
                                            <div
                                                key={service.id}
                                                onClick={() => handleServiceClick(service)}
                                                className={`cursor-pointer rounded-lg border-l-4 p-4 shadow-sm transition-all hover:shadow-md ${
                                                    service.has_form
                                                        ? 'border-green-500 bg-green-50 hover:bg-green-100'
                                                        : 'cursor-not-allowed border-gray-300 bg-gray-50 hover:bg-gray-100'
                                                }`}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h3 className="mb-1 font-semibold text-gray-800">{service.title}</h3>
                                                        <p className="mb-2 text-sm text-gray-600">{service.description}</p>
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-xs text-gray-500">Code: {service.code}</span>
                                                            {service.has_form ? (
                                                                <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                                                                    <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                                            clipRule="evenodd"
                                                                        />
                                                                    </svg>
                                                                    Available
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800">
                                                                    <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                                                            clipRule="evenodd"
                                                                        />
                                                                    </svg>
                                                                    Coming Soon
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 text-center">
                            <div className="mb-4 text-6xl">📭</div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-700">No Services Available</h3>
                            <p className="text-gray-500">There are currently no government services available. Please check back later.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default ListOfServices;
