'use client'

import { VirtuosoGrid } from "react-virtuoso"
import useOrders from "../hooks/use-orders"
import OrderCard from "./order-card"
import { MdError } from "react-icons/md"
import { IoMdRefresh } from "react-icons/io"
import OrderLoadingSkeleton from "./order-loading-skeleton"
import { FaClipboardList } from "react-icons/fa"
import { useRef, useState } from "react"
import OrderDetails from "./order-details"
import { Order } from "@repo/shared"
import OrderErrorSkeleton from "./order-error-skeleton"

export default function OrdersContainer() {
    const modalRef = useRef<HTMLDialogElement>(null)
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
    const { data, hasNextPage, isLoading, isError, isFetchingNextPage, isFetchNextPageError, fetchNextPage ,refetch , error } = useOrders('limit=60')
    const orders = data?.pages.flatMap(page => page?.data.items ?? []) ?? []
    const handleEndReached = () => {
        if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
            fetchNextPage()
        }
    }
    return (
        <>
            {isLoading && <OrderLoadingSkeleton />}
            {isError && <OrderErrorSkeleton refetch={refetch} error={error} />}
            {(data && data?.pages[0]?.data.items.length !== 0) &&
                <div className="p-5 container mx-auto">
                    <VirtuosoGrid
                        useWindowScroll
                        totalCount={orders.length}
                        overscan={200}
                        listClassName="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5"
                        itemContent={(index) => (
                            <OrderCard setSelectedOrder={setSelectedOrder} modalRef={modalRef} order={orders[index]} index={index} />
                        )}
                        computeItemKey={(index) => orders[index].id}
                        endReached={handleEndReached}
                    />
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
                </div>
            }
            {
                data?.pages[0]?.data.items.length === 0 &&
                <div className="h-[calc(100dvh-64px)] p-5">
                    <div className="size-full border-2 border-base-content/50 border-dashed rounded-2xl flex items-center justify-center">
                        <div className="flex items-center gap-2 text-base-content/50 font-semibold">
                            <FaClipboardList className="size-10 mb-2" />
                            You have no order yet!
                        </div>
                    </div>
                </div>
            }
            <OrderDetails selectedOrder={selectedOrder} modalRef={modalRef} />
        </>
    )
}
