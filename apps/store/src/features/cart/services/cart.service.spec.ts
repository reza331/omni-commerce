
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { cartApi } from './cart.service'

const { apiMock } = vi.hoisted(() => ({
    apiMock: vi.fn()
}))

vi.mock('@/shared/libs/api/api', () => ({
    api: apiMock
}))

describe('cartApi', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should get cart', async () => {
        await cartApi.getCart()
        expect(apiMock).toHaveBeenCalledWith('/proxy/cart')
    })

    it('should add item to cart', async () => {
        const item = {
            productId: 'p1',
            quantity: 2
        }
        await cartApi.addToCart(item)
        expect(apiMock).toHaveBeenCalledWith('/proxy/cart/items', {
            method: 'POST',
            body: JSON.stringify(item)
        })
    })
    it('should update cart item', async () => {
        const item = {
            productId: 'p1',
            quantity: 3
        }
        await cartApi.updateCart(item)
        expect(apiMock).toHaveBeenCalledWith('/proxy/cart/items/p1', {
            method: 'PATCH',
            body: JSON.stringify(item)
        })
    })
    it('should remove cart item', async () => {
        await cartApi.removeFromCart('p1')
        expect(apiMock).toHaveBeenCalledWith('/proxy/cart/items/p1', {
            method: 'DELETE'
        })
    })
})
