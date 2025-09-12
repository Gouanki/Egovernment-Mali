type HeroFormProps = {
    service?: {
        id: number;
        title: string;
        code: string;
        description: string;
        service_category: {
            name: string;
        };
    };
};

export default function HeroForm({ service }: HeroFormProps) {
    if (service) {
        return (
            <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
                <div className="mb-4">
                    <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                        {service.service_category?.name}
                    </span>
                </div>
                <h1 className="mb-4 text-4xl leading-tight font-bold text-gray-900 md:mb-6 md:text-4xl">Apply for {service.title}</h1>
                <p className="mx-auto mb-6 max-w-3xl text-xl text-gray-700 md:text-xl">{service.description}</p>
                <div className="mb-8">
                    <span className="inline-block rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800">
                        Service Code: {service.code}
                    </span>
                </div>
                <p className="mx-auto mb-12 max-w-2xl text-lg text-gray-700">
                    Complete the application form below to submit your request for this government service.
                </p>
            </div>
        );
    }

    return (
        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
            <h1 className="mb-4 text-4xl leading-tight font-bold text-gray-900 md:mb-6 md:text-4xl">
                Your Government,
                <br />
                At Your Fingertips
            </h1>
            <p className="mx-auto mb-12 max-w-3xl text-xl text-gray-700 md:text-xl">
                Access government services securely and efficiently, anytime, anywhere
            </p>
            <div className="flex items-center justify-center space-y-0 space-x-6">
                <button className="hover:bg-opacity-90 w-full transform rounded-lg bg-[#2C5EA0] px-7 py-2 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl md:w-auto md:px-10 md:py-2">
                    Get Started
                </button>
                <button className="w-full transform rounded-lg bg-white px-7 py-2 text-lg font-semibold text-[#1A3A6C] shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-[#E0E4E8] hover:shadow-xl md:w-auto md:px-10 md:py-2">
                    Learn More
                </button>
            </div>
        </div>
    );
}
