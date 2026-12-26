import { NormalizedError, ProductResponse } from "@repo/shared";
import { QueryObserverResult } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { BiArrowBack } from "react-icons/bi";
import { IoMdRefresh } from "react-icons/io";
import { MdError, MdImageNotSupported } from "react-icons/md";
import { SiGhostery } from "react-icons/si";
const errorMessages = {
    network: "Unable to connect. Check your internet connection.",
    rateLimit: "Too many requests. Please wait and try again.",
    server: "Something went wrong on our server. Please try again.",
    notFound: "Products is removed or could not be found!",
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

export default function ProductFailedSkeleton({ error, refetch }: {
    error: NormalizedError | null,
    refetch: () => Promise<QueryObserverResult<ProductResponse | null, NormalizedError>>
}) {
    const router = useRouter()
    return (
        <div className='p-5 container mx-auto'>
            {
                <div className='bg-base-100 text-base-content/50 rounded-2xl flex flex-col md:flex-row relative shadow-lg overflow-hidden p-1'>
                    <div className='w-full md:w-[46%] lg:w-[35%] xl:w-[30%] aspect-square bg-base-300 rounded-xl flex items-center justify-center'>
                        <MdImageNotSupported className="size-10" />
                    </div>
                    <div className="mb-5 px-5 py-3 flex flex-col gap-2 w-full md:w-[54%] lg:w-[65%] xl:w-[70%]">
                        <h2 className="text-lg font-semibold bg-base-300 w-1/2 p-2 flex items-center gap-2">
                            <MdError className="size-7" />
                            <span className="line-clamp-1">
                                No Content!
                            </span>
                        </h2>
                        {/* rate */}
                        <div className="flex bg-base-300 items-center gap-2 w-fit">
                            <div className="my-1">
                                <span className="invisible">Lorem ipsum dolor sit amet.</span>
                            </div>
                        </div>
                        {/*  */}
                        <div className="text-2xl bg-base-300 w-fit"><span className="invisible">$130,000</span></div>
                        <p className="text-sm text-base-content/70 h-15 bg-base-300">
                            <span className="line-clamp-3 invisible">Lorem, ipsum dolor sit </span>
                        </p>
                        <div className="flex items-center gap-2 text-sm font-semibold w-fit bg-base-300"><span className="invisible">Lorem, ipsum dolor.</span></div>
                    </div>
                    <div className="absolute top-[30%] rounded-2xl z-10 left-1/2 -translate-x-1/2 text-white">
                        <div className="bg-rose-700 p-3 text-xs md:text-sm flex items-center justify-between rounded-t-2xl">
                            <div className="flex items-center gap-1 whitespace-nowrap">
                                <MdError className="size-5" />
                                Failed to load content!
                            </div>
                            {
                                error?.status === 404 ? (
                                    <button onClick={() => router.replace('/')} className="btn text-white btn-sm bg-transparent ring-0 border-0">
                                        <BiArrowBack className="size-5" />
                                        Back Home
                                    </button>
                                ) : (
                                    <button onClick={() => refetch()} className="btn btn-sm text-white bg-transparent ring-0 border-0">
                                        <IoMdRefresh className="size-5" />
                                        Retry
                                    </button>
                                )
                            }
                        </div>
                        <div className="bg-rose-800 p-4 text-xs md:text-sm flex gap-2 rounded-b-2xl">
                            {error?.status === 404 && <SiGhostery className="size-5" />} {selectMessage(error)}
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}
