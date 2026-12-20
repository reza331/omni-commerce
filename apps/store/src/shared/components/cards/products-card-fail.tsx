import { MdError } from "react-icons/md";
import { MdImageNotSupported } from 'react-icons/md'


export default function ProductsCardFail() {
    return (
        <div className="relative size-full bg-base-100 rounded-[20px] shadow-sm shadow-black/15  overflow-hidden">
            {/* info + image */}
            <div className="p-1">
                <div className="w-full flex items-center justify-center h-25 lg:h-45 p-2 bg-base-300 rounded-2xl text-base-content/50">
                    <MdImageNotSupported className='size-6 lg:size-10' />
                </div>
                <div className="w-full p-2">
                    {/* title */}
                    <h2 className="flex items-center gap-1 text-xs lg:text-[1rem] font-semibold line-clamp-2 h-8 lg:h-12  bg-base-300 text-base-content/50 p-3"><MdError /> No Content!</h2>
                    {/* price */}
                    <div className="flex items-center gap-3 mt-2 text-xs lg:text-[1rem]  bg-base-300">
                        <span className="invisible">$</span>
                    </div>
                    {/* rate */}
                    <div className="h-4 w-1/2 my-2 bg-base-300 ">
                    </div>
                </div>
            </div>
            {/* cart button */}
            <button className="w-full text-xs lg:text-[1rem] flex justify-center bg-B text-white py-2.5 rounded-t-none">
                <span className="invisible">Add To Cart</span>
            </button>
        </div>
    )
}
