import { api } from "@/shared/libs/api/api"
import { CartItem, CartResponse } from "@repo/shared"

export const cartApi = {
    getCart: (signal?:AbortSignal) => {
        return api<CartResponse>('/proxy/cart')
    },
    addToCart: (item: CartItem) => {
        return api(`/proxy/cart/items`, {
            method: 'POST',
            body: JSON.stringify(item),
        })
    },
    updateCart: (item: CartItem) => {
        return api(`/proxy/cart/items/${item.productId}`, {
            method: 'PATCH',
            body: JSON.stringify(item)
        })
    },
    removeFromCart: (productID: string) => {
        return api(`/proxy/cart/items/${productID}`, {
            method: 'DELETE'
        })
    }

}