import { CartResponse, NormalizedError } from "@repo/shared"
import CartFailedItem from "./cart-failed-item"
import { QueryObserverResult } from "@tanstack/react-query"
import { MdError } from "react-icons/md"
import { IoMdRefresh } from "react-icons/io"
const cardArray = new Array(40).fill('')
const errorMessages = {
    network: "Unable to connect. Check your internet connection.",
    rateLimit: "Too many requests. Please wait and try again.",
    server: "Something went wrong on our server. Please try again.",
    notFound: "User's cart could not be found.",
    unknown: "Something went wrong. Please try again.",
    unauthorized: "Unauthorized. Please Login.",
}
function selectMessage(error: NormalizedError | null) {
    if (!error) return errorMessages.unknown
    if (error.code === 'NETWORK_ERROR') {
        return errorMessages.network
    }
    switch (error.status) {
        case 429:
            return errorMessages.rateLimit
        case 401:
            return errorMessages.unauthorized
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
export default function CartFailedSkeleton({ error, refetch }: {
    error: NormalizedError | null,
    refetch: () => Promise<QueryObserverResult<CartResponse | null, NormalizedError>>
}) {
    return (
        <div className="flex flex-col gap-4 relative h-[calc(100dvh-180px)] overflow-hidden">
            {cardArray.map((_, index) =>
                <CartFailedItem key={index} />
            )}
            <div className="absolute left-1/2 -translate-x-1/2 top-40 z-10">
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
                <div className="bg-rose-800 text-white p-3 text-xs md:text-sm rounded-b-2xl">
                    {selectMessage(error)}
                </div>
            </div>
        </div>
    )
}
