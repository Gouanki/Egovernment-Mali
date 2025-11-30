import { Link } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { FiExternalLink, FiSearch, FiX } from 'react-icons/fi';

interface Service {
    id: number;
    title: string;
    code: string;
    description: string;
    service_category?: {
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
}

interface ServiceSearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ServiceSearchModal: React.FC<ServiceSearchModalProps> = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Service[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const performSearch = async (query: string) => {
        if (!query.trim()) {
            setSearchResults([]);
            setHasSearched(false);
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`/api/services/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            setSearchResults(data.services || []);
            setHasSearched(true);
        } catch (error) {
            console.error('Search failed:', error);
            setSearchResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            performSearch(searchQuery);
        }, 300); // 300ms debounce

        return () => clearTimeout(debounceTimer);
    }, [searchQuery]);

    const handleClose = () => {
        setSearchQuery('');
        setSearchResults([]);
        setHasSearched(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
            {/* Backdrop */}
            <div className="bg-opacity-50 absolute inset-0 bg-black/50" onClick={handleClose} />

            {/* Modal */}
            <div className="relative mx-4 w-full max-w-2xl rounded-lg bg-white shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 p-4">
                    <h3 className="text-lg font-semibold text-gray-900">Search Services</h3>
                    <button onClick={handleClose} className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                        <FiX className="h-5 w-5" />
                    </button>
                </div>

                {/* Search Input */}
                <div className="border-b border-gray-200 p-4">
                    <div className="relative">
                        <FiSearch className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search for services..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-10 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                            autoFocus
                        />
                    </div>
                </div>

                {/* Results */}
                <div className="max-h-96 overflow-y-auto p-4">
                    {isLoading && (
                        <div className="flex items-center justify-center py-8">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                            <span className="ml-3 text-gray-600">Searching...</span>
                        </div>
                    )}

                    {!isLoading && hasSearched && searchResults.length === 0 && searchQuery.trim() && (
                        <div className="py-8 text-center">
                            <FiSearch className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No services found</h3>
                            <p className="mt-1 text-sm text-gray-500">Try adjusting your search terms or browse all services.</p>
                            <Link
                                href="/services"
                                className="mt-4 inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                onClick={handleClose}
                            >
                                Browse All Services
                            </Link>
                        </div>
                    )}

                    {!isLoading && searchResults.length > 0 && (
                        <div className="space-y-3">
                            {searchResults.map((service) => (
                                <div
                                    key={service.id}
                                    className="rounded-lg border border-gray-200 p-4 transition-all hover:border-blue-300 hover:shadow-md"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2">
                                                <h4 className="text-lg font-medium text-gray-900">{service.title}</h4>
                                                <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                                                    {service.code}
                                                </span>
                                            </div>

                                            {service.description && <p className="mt-1 line-clamp-2 text-sm text-gray-600">{service.description}</p>}

                                            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                                {service.service_category && <span>Category: {service.service_category.name}</span>}
                                                {service.institution && <span>Institution: {service.institution.name}</span>}
                                                {service.price && <span className="font-medium text-green-600">Price: ${service.price}</span>}
                                                {service.has_form && (
                                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                                                        Has Application Form ({service.form_fields_count} fields)
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <Link
                                            href={`/services/${service.id}/apply`}
                                            className="ml-4 inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                            onClick={handleClose}
                                        >
                                            Apply Now
                                            <FiExternalLink className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {!hasSearched && !isLoading && (
                        <div className="py-8 text-center">
                            <FiSearch className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">Start searching</h3>
                            <p className="mt-1 text-sm text-gray-500">Type in the search box above to find government services.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ServiceSearchModal;
