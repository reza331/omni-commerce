export default function OrderCardLoadingSkeleton() {
    return (
        <div className='bg-base-100 card shadow-sm p-2 rounded-2xl cursor-default text-base-content/80'>
            <div className='flex items-center justify-between p-3'>
                <h2 className='text-xs lg:text-sm font-semibold w-fit skeleton'><span className="invisible">Order 111</span></h2>
            </div>
            <div className='text-[10px] lg:text-xs mb-4 mx-3 skeleton'><span className="invisible">text-text-text</span></div>
            <div className="w-full flex items-center h-14 lg:h-20 p-2 rounded-2xl ps-3 lg:ps-5 skeleton">
                
            </div>
            <button className='btn btn-block rounded-xl my-2 btn-sm skeleton'></button>
        </div>
    )
}
