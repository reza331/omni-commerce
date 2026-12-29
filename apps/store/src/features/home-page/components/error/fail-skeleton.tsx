import ProductsCardFail from "@/shared/components/cards/products-card-fail"
import { NormalizedError, ProductsResponse } from "@repo/shared"
import { InfiniteData, QueryObserverResult } from "@tanstack/react-query"
import { IoMdRefresh } from "react-icons/io"
import { MdError } from "react-icons/md"

const cardsArray = new Array(60).fill('')
const errorMessages = {
    network: "Unable to connect. Check your internet connection.",
    rateLimit: "Too many requests. Please wait and try again.",
    server: "Something went wrong on our server. Please try again.",
    notFound: "Products could not be found.",
    unknown: "Something went wrong. Please try again.",
}
function selectMessage(error: NormalizedError | null) {
    if (!error) return errorMessages.unknown
    if (error.code === 'NETWORK_ERROR') {
        return errorMessages.network
    }
    switch (error.status) {
        case 429:
            return errorMessages.rateLimit
        case 404:
            return errorMessages.notFound
        case 500:
        case 502:
        case 503:
        case 504:
            return errorMessages.server
        default: return errorMessages.unknown
    }
}

export default function FailSkeleton({ error, refetch }: {
    error: NormalizedError | null,
    refetch: () => Promise<QueryObserverResult<InfiniteData<ProductsResponse | null, unknown>, {
        message: string
        status?: number | undefined
        code?: string | undefined
    }>>
}) {
    return (
        <div className="container mx-auto px-5 h-[calc(100dvh-112px)] overflow-hidden relative">
            <div className="absolute text-white left-1/2 right-1/2 top-[40%] -translate-x-1/2 z-50 w-fit">
                <div className="bg-rose-700 p-3 flex justify-between gap-16 rounded-t-2xl">
                    <div className=" font-semibold flex items-center gap-1">
                        <MdError className="md:size-5" />
                        <span className="text-xs md:text-sm whitespace-nowrap">Failed to load content</span>
                    </div>
                    <button onClick={() => refetch()} className="flex items-center gap-1 cursor-pointer">
                        <IoMdRefresh className="md:size-5" />
                        <span className="text-xs md:text-sm">Retry</span>
                    </button>
                </div>
                <div className="bg-rose-800 p-3 text-xs md:text-sm rounded-b-2xl">
                    <div><span className="font-semibold"></span> {selectMessage(error)}</div>
                </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 mt-5">
                {cardsArray.map((_, index) =>
                    <ProductsCardFail key={index} />
                )}
            </div>
        </div>
    )
}
