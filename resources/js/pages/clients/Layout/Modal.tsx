import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { CgAlarm } from 'react-icons/cg';
import { FaMapLocationDot } from 'react-icons/fa6';
import { IoCloseCircleSharp, IoPricetags } from 'react-icons/io5';

type ModalProps = {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Modal({ isOpen, setIsOpen }: ModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-black backdrop-blur-2xl"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Modal Box */}
                    <motion.div
                        initial={{ opacity: 0, y: -50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -50, scale: 0.9 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed top-1/2 left-1/2 z-50 max-h-[500px] w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-scroll rounded-sm bg-white p-10 shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b-[1px] pb-4">
                            <h2 className="rounded-sm bg-blue-200 px-3 py-1 text-xl font-bold text-gray-800">Service Details</h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="rounded-full bg-gray-100 p-2 text-gray-600 transition-colors hover:bg-gray-200 hover:text-red-500"
                            >
                                <IoCloseCircleSharp className="text-2xl" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="mt-4 space-y-3 text-gray-700">
                            <p>Welcome to our service. This modal is designed to look clean, minimal, and user-friendly — just like Irembo’s.</p>

                            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                                <div className="flex items-center space-x-2">
                                    <CgAlarm className="text-lg text-blue-500" />
                                    <span>Time: 08:30 AM</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaMapLocationDot className="text-lg text-red-500" />
                                    <span>Kigali, Rwanda</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <IoPricetags className="text-lg text-green-500" />
                                    <span>Price: $50</span>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-6 flex justify-end gap-3">
                            <Link href="/form-stepper" className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700">
                                Continue
                            </Link>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
