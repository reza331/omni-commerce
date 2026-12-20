export default function CartItemSkeleton() {
    return (
        <div className="flex items-center bg-base-100 p-5 rounded-2xl justify-between">
            {/* product info */}
            <div className="flex items-center">
                <div className="size-16 skeleton">
                </div>
                <div className="ms-4 flex flex-col gap-1">
                    <div className="text-sm font-semibold skeleton w-fit"><span className="invisible">texttexttexttexttexttexttext</span></div>
                    <div className="text-sm text-base-content/70 font-semibold skeleton w-fit"><span className="invisible">200,000</span></div>
                    <div className="text-xs text-base-content/40 skeleton w-fit"><span className="invisible">In stock : 100</span></div>
                </div>
            </div>
        </div>
    )
}
