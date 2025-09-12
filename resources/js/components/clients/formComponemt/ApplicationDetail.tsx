import { HiOutlineClipboardDocumentList } from 'react-icons/hi2';
export default function () {
    return (
        <div className="max-h-lg container mx-auto my-3 h-[300px] overflow-y-scroll rounded-[7px] border-2 border-blue-800">
            <div className="border-b-[2px] border-blue-200 bg-gradient-to-r from-[#1A3A6C] to-[#1A3A6C]/80 p-2">
                <div className="flex items-center gap-2">
                    <HiOutlineClipboardDocumentList className="text-2xl text-white" />
                    <h1 className="text-lg font-bold text-white">Application Details</h1>
                </div>
            </div>
        </div>
    );
}
