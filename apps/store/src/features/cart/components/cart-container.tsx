'use client'
import { FaShoppingCart } from "react-icons/fa"
import useCart from "../hooks/use-cart"
import CartItemCard from "./cart-item"
import CartLoadingContainer from "./cart-loading-container"
import CartFailedSkeleton from "./cart-failed-skeleton"
import CartCheckoutQuote from "./cart-checkout-quote"
import useQuotelogic from "../hooks/use-quote-logic"
import { useIsMutating } from "@tanstack/react-query"


export default function CartContainer() {
    const { data, isError, isLoading, refetch, error, isFetching } = useCart()
    const { createQuote, isDeleting, modalRef, quoteLoading } = useQuotelogic()
    const isMutating = useIsMutating({mutationKey:['cart']})
    return (
        <>
            <div className={`p-4`}>
                <div className={`mb-4 font-semibold flex items-center justify-between px-5 bg-base-200 border-2 border-base-content/5 py-3 z-20 sticky top-15`}>
                    <div className="flex items-center gap-2">
                        <FaShoppingCart className="size-5 mb-1" />
                        Your shopping cart
                    </div>
                    <div className="flex items-center gap-4">
                        {isFetching && <div className="text-xs text-teal-600">Updating ...</div>}
                        <button disabled={quoteLoading || !!isMutating || isFetching || isDeleting || data?.data.items.length === 0}
                            onClick={createQuote}
                            className="btn bg-sky-800 text-white disabled:text-white/50 rounded-2xl">
                            {quoteLoading && <span className="loading loading-spinner loading-xs"></span>} Purchase
                        </button>
                    </div>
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
                    <div className="h-[calc(100dvh-180px)] flex items-center justify-center text-base-content/50 font-semibold gap-3 border-2 border-dashed rounded-3xl">
                        <FaShoppingCart className="size-8" />
                        Your cart is empty!
                    </div>
                }
            </div>
            <CartCheckoutQuote modalRef={modalRef} />
        </>
    )
}
