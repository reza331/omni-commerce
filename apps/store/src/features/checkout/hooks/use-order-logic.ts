import { cartSignalKey, productsSignalKey } from "@/features/auth/components/auth-sync"
import useCart from "@/features/cart/hooks/use-cart"
import useQuotelogic from "@/features/cart/hooks/use-quote-logic"
import { cartApi } from "@/features/cart/services/cart.service"
import { useCartQuote } from "@/features/cart/stores/quote-store"
import { purchaseApi } from "@/features/orders/services/orders.services"
import ErrorToast from "@/shared/components/toasts/error-toast"
import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { createElement, useEffect, useState } from "react"
import { toast } from "sonner"

export default function useOrderLogic() {
    const idempotencyKey = crypto.randomUUID()
    const quote = useCartQuote()
    const router = useRouter()
    const { createQuote, quoteLoading } = useQuotelogic()
    const { data: cartData, isLoading: cartLoading } = useCart()
    const qc = useQueryClient()
    const [orderLoading, setOrderLoading] = useState(false)
    const createOrder = async () => {
        try {
            if (quoteLoading || cartLoading || orderLoading) return
            setOrderLoading(true)
            const data = await purchaseApi.createOrder(idempotencyKey)
            if (cartData) {
                await Promise.all(
                    cartData.data.items.map(i => cartApi.removeFromCart(i.productId))
                )
            }
            await qc.invalidateQueries({ queryKey: ['cart'] })
            await qc.invalidateQueries({ queryKey: ['products'] })
            localStorage.setItem(productsSignalKey, crypto.randomUUID())
            localStorage.setItem(cartSignalKey, crypto.randomUUID())
            router.replace(`/checkout/${data.data?.data.id}/payment`)
        } catch (error) {
            toast.custom(() => createElement(ErrorToast, { message: 'Failed to create order! try again.' }))
        } finally {
            setOrderLoading(false)
        }
    }
    useEffect(() => {
        if (!quote) {
            createQuote()
        }
    }, [quote])
    return { createOrder, orderLoading, cartLoading, quote, quoteLoading }
}
