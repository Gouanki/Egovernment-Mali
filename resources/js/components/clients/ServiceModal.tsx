import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { CiBarcode } from 'react-icons/ci';
import { FaBuildingColumns } from 'react-icons/fa6';
import { GiReceiveMoney } from 'react-icons/gi';
import { IoLocation } from 'react-icons/io5';
import { TbCategoryPlus } from 'react-icons/tb';
import { route } from 'ziggy-js';

type ServiceModalProps = {
    service: any;
    isOpen: boolean;
    onClose: () => void;
};

const ServiceModal = ({ service, isOpen, onClose }: ServiceModalProps) => {
    return (
        <AnimatePresence>
            {isOpen && service && (
                <div className="fixed inset-0 z-40 my-auto flex items-center justify-center p-3">
                    {/* Overlay */}
                    <motion.div className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />

                    {/* Modal */}
                    <motion.div
                        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Header */}

                        {/* Body */}
                        <div className="space-y-6 p-6">
                            {/* Title & Price */}
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-800">{service.title}</h3>
                                {service.price && (
                                    <div className="flex items-center justify-between gap-1 rounded bg-green-100 px-3 py-1 text-sm font-medium text-green-700 shadow">
                                        <GiReceiveMoney className="text-green-600" />
                                        <span>{service.price} FCFA</span>
                                    </div>
                                )}
                            </div>

                            {/* Service Code + Category + Institution */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="rounded-lg bg-gray-50 p-4 shadow-sm">
                                    <div className="mb-2 flex items-center gap-2">
                                        <CiBarcode className="text-blue-500" />
                                        <p className="text-sm font-medium text-gray-500">Service Code</p>
                                    </div>
                                    <p className="font-medium text-black">{service.code}</p>
                                </div>
                                <div className="rounded-lg bg-gray-50 p-4 shadow-sm">
                                    <div className="mb-2 flex items-center gap-2">
                                        <TbCategoryPlus className="text-blue-500" />
                                        <p className="text-sm font-medium text-gray-500">Category</p>
                                    </div>
                                    <p className="font-medium text-black">{service.service_category?.name || 'N/A'}</p>
                                </div>
                                <div className="rounded-lg bg-gray-50 p-4 shadow-sm md:col-span-2">
                                    <div className="mb-2 flex items-center gap-2">
                                        <FaBuildingColumns className="text-blue-400" />
                                        <p className="text-sm font-medium text-gray-500">Institution</p>
                                    </div>
                                    <p className="font-medium text-black">{service.institution?.name || 'All Institutions'}</p>
                                </div>
                                {service.institution?.location && (
                                    <div className="rounded-lg bg-gray-50 p-4 shadow-sm md:col-span-2">
                                        <div className="mb-2 flex items-center gap-2">
                                            <IoLocation className="text-blue-400" />
                                            <p className="text-sm font-medium text-gray-500">Location</p>
                                        </div>
                                        <p className="font-medium text-black">
                                            {service.institution.location.name}
                                            {service.institution.address && (
                                                <span className="mx-2 ml-1 inline-block text-sm text-gray-600">{service.institution.address}</span>
                                            )}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Description */}
                            {service.description && (
                                <div>
                                    <div className="mb-2 flex items-center gap-2">
                                        <i className="fa fa-file-alt text-indigo-500"></i>
                                        <p className="text-sm font-medium text-gray-500">Description</p>
                                    </div>
                                    <p className="text-gray-700">{service.description}</p>
                                </div>
                            )}

                            {/* Form Information */}

                            {/* Important Note */}
                            <div className="rounded-lg border-l-4 border-blue-400 bg-blue-50 p-4">
                                <p className="text-sm text-blue-700">
                                    <i className="fa fa-info-circle mr-1"></i>
                                    Ensure you have all required documents before applying.
                                </p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-2 border-t bg-gray-50 px-6 py-4">
                            <button className="rounded bg-gray-500 px-4 py-2 text-white transition hover:bg-gray-600" onClick={onClose}>
                                <i className="fa fa-times me-1"></i> Close
                            </button>
                            {service.has_form ? (
                                <Link
                                    href={route('client.service.form', service.id)}
                                    className="rounded bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                                    onClick={onClose}
                                >
                                    <i className="fa fa-paper-plane me-1"></i> Apply Now
                                </Link>
                            ) : (
                                <button type="button" className="cursor-not-allowed rounded bg-gray-400 px-4 py-2 text-white" disabled>
                                    <i className="fa fa-clock me-1"></i> Form Not Available
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ServiceModal;
