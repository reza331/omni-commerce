import { MdError, MdImageNotSupported } from "react-icons/md";

export default function OrderFailedCard() {
    return (
        <div className='bg-base-100 card shadow-sm p-2 rounded-2xl cursor-default text-base-content/50'>
            <div className='flex items-center justify-between p-2 w-fit'>
                <h2 className='text-xs lg:text-sm font-semibold w-fit bg-base-300 px-2 py-1'>
                    <span className="flex items-center gap-1"><MdError />Failure</span>
                </h2>
            </div>
            <div className='text-[10px] lg:text-xs mb-4 mx-2 bg-base-300'>
                <span className="invisible">text-text-text</span>
            </div>
            <div className="w-full flex items-center justify-center h-14 lg:h-20 p-2 ps-3 lg:ps-5 bg-base-300">
                <MdImageNotSupported className="size-10" />
            </div>
            <button className='btn btn-block my-2 btn-sm bg-base-300'></button>
        </div>
    )
}
