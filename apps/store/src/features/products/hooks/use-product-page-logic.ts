import useMe from "@/features/auth/hooks/use-me"
import useCart from "@/features/cart/hooks/use-cart"
import useCartMutation from "@/features/cart/hooks/use-cart-mutation"
import { ProductResponse } from "@repo/shared"
import { useRouter } from "next/navigation"
import { useState } from "react"
export default function useProductPageLogic(id: string, productData: ProductResponse | null | undefined, alreadyInCart: number) {
    const [counter, setCounter] = useState(1)
    const { data, isLoading, isSuccess } = useMe()
    const { isError, isLoading: cartLoading } = useCart()
    const router = useRouter()
    const cartMutation = useCartMutation()
    const maxAddable = Math.max(0, (productData?.data.available ?? 0) - alreadyInCart)
    const increase = () => {
        if (!productData || counter >= maxAddable || cartMutation.isPending) return
        setCounter(prev => Math.min(prev + 1, maxAddable))
    }
    const decrease = () => {
        if (!productData || counter <= 1 || cartMutation.isPending) return
        setCounter(prev => prev - 1)
    }
    const addToCart = async () => {
        if (isLoading || cartLoading) return
        if (isError && isSuccess) return
        if (!data?.data) {
            router.replace('/login')
            return
        }
        if (cartMutation.isPending || !productData || productData.data.available <= alreadyInCart || counter > maxAddable) return
        try {
            await cartMutation.mutateAsync({ productId: id, quantity: counter })
            setCounter(1)
        } catch {

        }
    }
    return { decrease, increase, addToCart, cartMutation, counter, maxAddable }
}
