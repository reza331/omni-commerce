import { cartSignalKey, productsSignalKey } from "@/features/auth/components/sync"
import { useLock } from "@/features/auth/stores/auth-store"
import useCart from "@/features/cart/hooks/use-cart"
import useCartRemove from "@/features/cart/hooks/use-cart-remove"
import useQuotelogic from "@/features/cart/hooks/use-quote-logic"
import { useCartQuote } from "@/features/cart/stores/quote-store"
import { purchaseApi } from "@/features/orders/services/orders.services"
import ErrorToast from "@/shared/components/toasts/error-toast"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { createElement, useEffect, useState } from "react"
import { toast } from "sonner"

const orderStorageKey = 'order-idemKey'

const getIdempotencyKey = () => {
    let key = sessionStorage.getItem(orderStorageKey)
    if (!key) {
        key = crypto.randomUUID()
        sessionStorage.setItem(orderStorageKey, key)
    }
    return key
}

export default function useOrderLogic() {
    const quote = useCartQuote()
    const router = useRouter()
    const { createQuote, quoteLoading, isError: quoteError, emptyCartError } = useQuotelogic()
    const { data: cartData, isLoading: cartLoading, isFetching: cartFetching } = useCart()
    const qc = useQueryClient()
    const [orderLoading, setOrderLoading] = useState(false)
    const { deleteMutation } = useCartRemove()
    const lock = useLock()

    const createOrder = async () => {
        try {
            if (lock) return
            const idempotencyKey = getIdempotencyKey()
            const data = await purchaseApi.createOrder(idempotencyKey)
            await qc.invalidateQueries({ queryKey: ['products'] })
            localStorage.setItem(productsSignalKey, crypto.randomUUID())
            sessionStorage.removeItem(orderStorageKey)
            return data
        } catch (error) {
            toast.custom(() => createElement(ErrorToast, {
                message: 'Failed to create order! try again.'
            }))
            return null
        }
    }

    const clearCart = async () => {
        try {
            if (lock) return
            if (cartData) {
                await Promise.all(
                    cartData.data.items.map(i => deleteMutation.mutate(i.productId))
                )
                localStorage.setItem(cartSignalKey, crypto.randomUUID())
            }
        } catch (error) {
            toast.custom(() => createElement(ErrorToast, {
                message: 'Something went wrong while trying to clear your cart!'
            }))
        }
    }

    const createHandler = async () => {
        if (quoteLoading || cartLoading || orderLoading || lock) return
        setOrderLoading(true)
        try {
            const data = await createOrder()
            const orderId = data?.data?.data.id
            if (!orderId) return
            router.replace(`/checkout/${orderId}/payment`)
            await clearCart()
        } finally {
            setOrderLoading(false)
        }
    }

    useEffect(() => {
        if (!lock && !quote && !quoteLoading && !quoteError) {
            createQuote()
        }
    }, [quote, quoteLoading, quoteError, lock])

    return { createQuote, createHandler, orderLoading, cartLoading, quote, quoteLoading, cartFetching, quoteError, emptyCartError }

}
