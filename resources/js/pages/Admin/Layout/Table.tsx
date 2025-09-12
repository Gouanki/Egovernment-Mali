import React from 'react';

interface TableProps {
    tableHead: string[];
    toggleBtn: string;
    tableTitle: string;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const Table: React.FC<TableProps> = ({ tableHead, toggleBtn, tableTitle, isOpen, setIsOpen }) => {
    return (
        <div className="rounded-lg bg-white shadow-md">
            <div className="border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-800">{tableTitle}</h2>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors duration-200 hover:bg-blue-700"
                    >
                        {toggleBtn}
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            {tableHead.map((header, index) => (
                                <th key={index} className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        <tr>
                            <td colSpan={tableHead.length} className="px-6 py-4 text-center text-gray-500">
                                No data available
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
