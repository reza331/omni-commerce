'use client'
import useProducts from "@/features/products/hooks/use-products"
import ProductCard from "@/shared/components/cards/product-card"
import useScrollPaginationLogic from "../../hooks/use-scroll-pagination-logic"
import LoadingProductsSkeletons from "../loading/loading-products-skeletons"
import FailSkeleton from "../error/fail-skeleton"
import { isNormalizedError, ProductsResponse } from "@repo/shared"
import { MdError } from "react-icons/md"
import { IoMdRefresh } from "react-icons/io"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { BsFillBoxSeamFill } from "react-icons/bs"

interface ProductsContainerProps {
    data: ProductsResponse | null
    initialParams?: string
}

export default function ProductsContainer({ data, initialParams }: ProductsContainerProps) {
    return (
        <Suspense>
            <Content data={data} initialParams={initialParams} />
        </Suspense>
    )
}

function Content({ data, initialParams }: ProductsContainerProps) {
    const searchParams = useSearchParams()
    const params = `limit=60${searchParams.toString() ? `&${searchParams.toString()}` : ''}`
    const { data: queryData, isFetchingNextPage, isFetchNextPageError, isLoading, isError, hasNextPage, fetchNextPage, error, refetch } = useProducts(initialParams, params, data)
    const { triggerElem } = useScrollPaginationLogic(isLoading, queryData, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage)
    return (
        <>
            {isLoading && <LoadingProductsSkeletons />}
            {isError && <FailSkeleton error={isNormalizedError(error) ? error : null} refetch={refetch} />}
            {queryData &&
                <div className="container mx-auto px-5">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 mt-5">
                        {queryData?.pages.map(p =>
                            p && p.data.items.map(i =>
                                <ProductCard key={i.id} {...i} />
                            )
                        )}
                    </div>
                    {/* loading spinner next Page */}
                    {(isFetchingNextPage) &&
                        <div className="bg-base-100 my-5 p-3 rounded-2xl flex items-center gap-2 justify-center text-xs">
                            <span className="loading loading-spinner loading-sm" />
                            Loading Content
                        </div>}
                    {(isFetchNextPageError && !isFetchingNextPage) &&
                        <div className="bg-rose-700 my-5 p-3 rounded-2xl flex items-center gap-2 justify-center text-xs font-semibold">
                            <MdError className="size-5 " />
                            Failed to load more content!
                            <button onClick={() => fetchNextPage()} className="flex items-center gap-1 cursor-pointer ms-5">
                                <IoMdRefresh className="size-5" />
                                <span className="text-xs">Retry</span>
                            </button>
                        </div>}
                    {/* nextPage trigger */}
                    <div ref={triggerElem} className="h-3" />
                </div>
            }
            {
                queryData?.pages[0]?.data.items.length === 0 &&
                <div className="size-full h-[70dvh] text-base-content/50 py-3 px-4">
                    <div className="size-full flex justify-center items-center flex-col border-2 border-dashed rounded-3xl">
                        <div className="flex items-center font-semibold">
                            <BsFillBoxSeamFill className="size-9 me-3" />
                            No product found
                        </div>
                    </div>
                </div>
            }
        </>
    )
}
