import { ProductsResponse } from "@repo/shared"
import { FetchNextPageOptions, InfiniteData, InfiniteQueryObserverResult } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"

export default function useScrollPaginationLogic(
    isLoading:boolean ,
    queryData: InfiniteData<ProductsResponse | null, unknown> | undefined,
    hasNextPage: boolean,
    isFetchingNextPage: boolean,
    isFetchNextPageError: boolean,
    fetchNextPage: (options?: FetchNextPageOptions | undefined) =>
        Promise<InfiniteQueryObserverResult<InfiniteData<ProductsResponse | null, unknown>, Error>>
) {

    const triggerElem = useRef<HTMLDivElement>(null)
    const [isInView, setIsInView] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !isFetchingNextPage) {
                setIsInView(true)
            } else {
                setIsInView(false)
            }
        })
        if (triggerElem.current) observer.observe(triggerElem.current)
        return () => observer.disconnect()
    }, [isFetchingNextPage , isLoading])

    useEffect(() => {
        const loadMore = async () => {
            if (!isInView) return
            if (!hasNextPage || isFetchingNextPage || isFetchNextPageError) return
            fetchNextPage()
        }
        loadMore()
    }, [isInView, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage, queryData?.pages.length])

    return { triggerElem, isInView }

}



