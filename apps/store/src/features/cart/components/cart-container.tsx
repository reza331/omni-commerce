'use client'
import { FaShoppingCart } from "react-icons/fa"
import useCart from "../hooks/use-cart"
import CartItemCard from "./cart-item"
import CartLoadingContainer from "./cart-loading-container"
import CartFailedSkeleton from "./cart-failed-skeleton"

export default function CartContainer() {
    const { data, isError, isLoading, refetch, error } = useCart()
    return (
        <div className={`p-4 ${(isLoading || isError) && 'overflow-hidden'} h-[calc(100dvh-64px)]`}>
            <div className={`mb-4 font-semibold flex items-center gap-2 ps-5`}>
                <FaShoppingCart className="size-5 mb-1" />
                Your shopping cart
            </div>
            {isLoading && <CartLoadingContainer />}
            {isError && <CartFailedSkeleton error={error} refetch={refetch} />}
            {data?.data &&
                <div className="flex flex-col gap-4">
                    {data.data.items.map(item =>
                        <CartItemCard key={item.productId} cartItem={item} />
                    )}
                </div>
            }
            {
                (data?.data && data.data.items.length === 0) &&
                <div className="h-[70dvh] flex items-center justify-center text-base-content/50 font-semibold gap-3 border-2 border-dashed rounded-3xl">
                    <FaShoppingCart className="size-8" />
                    Your cart is empty!
                </div>
            }
        </div>
    )
}
