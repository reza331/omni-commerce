export default function QuoteSkeleton() {
    return (
        <div className="rounded-2xl bg-base-100 p-5 h-[calc(100dvh-180px)]">
            <div className="flex justify-between items-center">
                <h2 className="font-bold flex items-center gap-2 skeleton"><span className='invisible'>TEXT-TEXT</span></h2>
            </div>
            <div className="divider my-2" />
            <div className="h-[60%] skeleton rounded-2xl">

            </div>
            <div className="flex items-center justify-between text-xs px-3 mt-4 text-base-content/50">
                <div className="flex items-center gap-2 skeleton"><span className='invisible'>TEXTTEXT</span></div>
            </div>
            <div className="divider my-2" />
            <div className="flex items-center justify-between text-xs px-3">
                <div className="flex items-center gap-2 skeleton"><span className='invisible'>TEXTTEXT TEXT</span></div>
            </div>
            <div className="divider my-2" />
            <div className="flex items-center justify-between text-xs px-3 mb-4">
                <div className="flex items-center gap-2 skeleton"><span className='invisible'>TEXTTEXT TEXT</span></div>
            </div>
        </div>
    )
}
