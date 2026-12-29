import { IoMdRefresh } from "react-icons/io";
import { MdError } from "react-icons/md";

export default function QuoteError({ retry }: { retry: () => void }) {
    return (
        <div className="rounded-2xl bg-base-100 p-5 h-[calc(100dvh-180px)] relative">
            {/* Errorbox */}
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2">
                <div className='flex items-center justify-between gap-10 rounded-t-2xl font-semibold bg-rose-700 text-white p-3 text-xs md:text-sm'>
                    <div className='flex items-center gap-1 whitespace-nowrap'>
                        <MdError className='size-4 md:size-5' />Failed to load Content
                    </div>
                    <button onClick={() => retry()} className='flex items-center gap-1 cursor-pointer'>
                        <IoMdRefresh className='size-4 md:size-5' /> Retry
                    </button>
                </div>
                <div className="text-xs md:text-sm rounded-b-2xl p-3 bg-rose-800">
                    Something went wrong, try again!
                </div>
            </div>
            {/* skeleton */}
            <div className="flex justify-between items-center">
                <h2 className="font-bold flex items-center gap-2 bg-base-300 p-2">
                    <span className='text-base-content/40 flex items-center gap-1'>
                        <MdError className="size-5" />
                        Failure!
                    </span>
                </h2>
            </div>
            <div className="divider my-2" />
            <div className="h-[60%] bg-base-300 rounded-2xl">

            </div>
            <div className="flex items-center justify-between text-xs px-3 mt-4 text-base-content/50">
                <div className="flex items-center gap-2 bg-base-300"><span className='invisible'>TEXTTEXT</span></div>
            </div>
            <div className="divider my-2" />
            <div className="flex items-center justify-between text-xs px-3">
                <div className="flex items-center gap-2 bg-base-300"><span className='invisible'>TEXTTEXT TEXT</span></div>
            </div>
            <div className="divider my-2" />
            <div className="flex items-center justify-between text-xs px-3 mb-4">
                <div className="flex items-center gap-2 bg-base-300"><span className='invisible'>TEXTTEXT TEXT</span></div>
            </div>
        </div>
    )
}
