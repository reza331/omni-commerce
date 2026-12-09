'use client'
import useProducts from "@/features/products/hooks/useProducts"
import ProductCard from "@/shared/components/cards/product-card"
import ProductCardSkeleton from "@/shared/components/cards/product-card-skeleton"
import { ProductsResponse } from "@repo/shared"
import useScrollPaginationLogic from "../../hooks/use-scroll-pagination-logic"

interface ProductsContainerProps {
    data: ProductsResponse | null
    initialParams?: string
}

export default function ProductsContainer({ data, initialParams }: ProductsContainerProps) {
    const { data: queryData, isFetchingNextPage, isFetchNextPageError, isLoading, isError, hasNextPage, fetchNextPage, error } = useProducts(initialParams, data)
    const { triggerElem } = useScrollPaginationLogic(queryData , hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage)

    if (isLoading) return <ProductCardSkeleton />

    return (
        <div className="container mx-auto px-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 mt-5">
                {queryData?.pages.map(p =>
                    p && p.data.items.map(i =>
                        <ProductCard key={i.id} {...i} />
                    )
                )}
            </div>
            {/* loading spinner next Page */}
            {(isFetchingNextPage) && <div className="bg-base-100 my-5 p-3 rounded-2xl flex items-center gap-2 justify-center text-xs">
                <span className="loading loading-spinner loading-sm" />
                Loading Content
            </div>}
            {/* nextPage trigger */}
            <div ref={triggerElem} className="h-1" />
        </div>
    )
}
