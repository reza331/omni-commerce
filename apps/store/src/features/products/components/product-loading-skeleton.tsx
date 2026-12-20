
export default function ProductLoadingSkeleton() {
    return (
        <div className='p-5 container mx-auto'>
            {
                <div className='bg-base-100 rounded-2xl flex flex-col md:flex-row relative shadow-lg overflow-hidden p-1'>
                    <div className='w-full md:w-[46%] lg:w-[35%] xl:w-[30%] aspect-square skeleton'>

                    </div>
                    <div className="mb-5 px-5 py-3 flex flex-col gap-2 w-full md:w-[54%] lg:w-[65%] xl:w-[70%]">
                        <h2 className="text-lg font-semibold skeleton w-1/2"><span className="invisible line-clamp-1">Lorem ipsum dolor sit amet.</span></h2>
                        {/* rate */}
                        <div className="flex items-center gap-2 skeleton w-fit">
                            <div className="my-1">
                                <span className="invisible">Lorem ipsum dolor sit amet.</span>
                            </div>
                        </div>
                        {/*  */}
                        <div className="text-2xl skeleton w-fit"><span className="invisible">$130,000</span></div>
                        <p className="text-sm text-base-content/70 h-15 skeleton">
                            <span className="line-clamp-3 invisible">Lorem, ipsum dolor sit </span>
                        </p>
                        <div className="flex items-center gap-2 text-sm font-semibold w-fit skeleton"><span className="invisible">Lorem, ipsum dolor.</span></div>
                    </div>
                </div>
            }
        </div>
    )
}
