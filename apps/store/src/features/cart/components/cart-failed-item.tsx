import { MdError, MdImageNotSupported } from "react-icons/md";

export default function CartFailedItem() {
    return (
        <div className="flex items-center bg-base-100 p-3 rounded-2xl justify-between">
            {/* product info */}
            <div className="flex items-center text-base-content/30">
                <div className="size-16 flex items-center justify-center bg-base-300">
                    <MdImageNotSupported />
                </div>
                <div className="ms-4 flex flex-col gap-1">
                    <div className="text-sm p-1 font-semibold bg-base-300 w-fit flex gap-1 items-center"><MdError className="size-5" /> No Content!<span className="invisible">texttexttexttexttexttexttext</span></div>
                    <div className="text-sm text-base-content/70 font-semibold bg-base-300 w-fit"><span className="invisible">200,000</span></div>
                    <div className="text-xs text-base-content/40 bg-base-300 w-fit"><span className="invisible">In stock : 100</span></div>
                </div>
            </div>
        </div>
    )
}
