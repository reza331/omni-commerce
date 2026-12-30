import { describe, expect, it, vi, beforeEach } from 'vitest'
import { purchaseApi } from './orders.services'
import { api } from '@/shared/libs/api/api'

vi.mock('@/shared/libs/api/api', () => ({
    api: vi.fn()
}))

describe('purchaseApi', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should create order with idempotency key', async () => {
        vi.mocked(api).mockResolvedValue({
            data: {
                id: 'order-1'
            }
        } as never)

        await purchaseApi.createOrder('test-idempotency-key')

        expect(api).toHaveBeenCalledWith('/proxy/orders', {
            method: 'POST',
            body: JSON.stringify({}),
            headers: {
                'Idempotency-Key': 'test-idempotency-key'
            }
        })
    })

    it('should get order by id', async () => {
        vi.mocked(api).mockResolvedValue({
            data: {
                id: 'order-1'
            }
        } as never)

        await purchaseApi.getOrderByID('order-1')

        expect(api).toHaveBeenCalledWith('/proxy/orders/order-1', {
            signal: undefined
        })
    })

    it('should get orders with query params and abort signal', async () => {
        const controller = new AbortController()

        vi.mocked(api).mockResolvedValue({
            data: {
                items: []
            }
        } as never)

        await purchaseApi.getOrders('page=1&limit=10', controller.signal)

        expect(api).toHaveBeenCalledWith(
            '/proxy/orders?page=1&limit=10',
            { signal: controller.signal }
        )
    })
})