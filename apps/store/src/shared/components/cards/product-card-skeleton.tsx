export default function ProductCardSkeleton() {
    return (
        <div className="relative size-full bg-base-100 rounded-[20px] shadow-sm shadow-black/15   overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]">
            {/* info + image */}
            <div className="p-1">
                <div className="w-full h-25 lg:h-45 p-2 bg-A rounded-2xl skeleton">
                </div>
                <div className="w-full p-2">
                    {/* title */}
                    <h2 className="text-xs lg:text-[1rem] font-semibold line-clamp-2 h-8 lg:h-12 skeleton bg-A"></h2>
                    {/* price */}
                    <div className="flex items-center gap-3 mt-2 text-xs lg:text-[1rem] skeleton bg-A">
                        <span className="invisible">$</span>
                    </div>
                    {/* rate */}
                    <div className="h-4 w-1/2 my-2 bg-A skeleton">
                    </div>
                </div>
            </div>
            {/* cart button */}
            <button className="w-full text-xs lg:text-[1rem] flex justify-center bg-base-100 py-2.5 skeleton rounded-t-none">
                <span className="invisible">Add To Cart</span>
            </button>
        </div>
    )
}
