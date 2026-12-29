import { AiFillDollarCircle } from "react-icons/ai";
import { HiShoppingCart } from "react-icons/hi";
import { IoMdRefresh } from "react-icons/io";
import { IoWallet } from "react-icons/io5";
import { MdError, MdLocalShipping } from "react-icons/md";

export default function PaymentError({ retry }: { retry: () => void }) {
    return (
        <div className="h-[calc(100vh-64px)] flex items-center justify-center cursor-default relative">
            {/* error box */}
            <div className="absolute top-[45%] left-1/2 -translate-x-1/2">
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
            <div className="w-80 p-5 rounded-2xl bg-base-100">
                <div className="bg-base-300 w-fit"><span className="text-base-content/50 flex items-center gap-2 font-semibold p-1"><MdError className="size-5" />Failure</span></div>
                <div className="divider"></div>
                <div className="bg-base-300">
                    <div className="invisible flex items-center justify-between text-xs text-base-content/60">
                        <div className="gap-2 flex items-center"><HiShoppingCart className="size-4" />Products</div>
                    </div>
                    <div className="invisible flex items-center justify-between text-xs mt-3 text-base-content/60">
                        <div className="gap-2 flex items-center"><MdLocalShipping className="size-4" />Shipping</div>
                    </div>
                    <div className="invisible flex items-center justify-between text-xs mt-3">
                        <div className="gap-2 flex items-center"><AiFillDollarCircle className="size-4" />Total</div>
                    </div>
                </div>
                <div className="divider"></div>
                <div className="btn btn-block rounded-none ring-0 border-0 bg-base-300 cursor-default"></div>
            </div>
        </div>
    )
}
