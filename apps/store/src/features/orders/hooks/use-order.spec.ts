import { describe, it, expect, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useOrder from './use-order'
import { purchaseApi } from '../services/orders.services'
import { createElement, type ReactNode } from 'react'

vi.mock('../services/orders.services', () => ({
    purchaseApi: {
        getOrderByID: vi.fn(),
    }
}))

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                retryDelay: 0
            }
        }
    })

    return ({ children }: { children: ReactNode }) =>
        createElement(QueryClientProvider, {
            client: queryClient,
            children
        })
}

describe('useOrder', () => {
    it('should get order by id', async () => {
        const order = {
            id: 'order-1'
        }

        vi.mocked(purchaseApi.getOrderByID).mockResolvedValue({
            data: order
        } as never)

        const { result } = renderHook(() => useOrder('order-1'), {
            wrapper: createWrapper()
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(purchaseApi.getOrderByID).toHaveBeenCalledWith(
            'order-1',
            expect.any(AbortSignal)
        )

        expect(result.current.data).toEqual(order)
    })
    it('should not retry on 404 error', async () => {
        const error = {
            status: 404,
            code: 'NOT_FOUND'
        }

        vi.mocked(purchaseApi.getOrderByID).mockRejectedValue(error)

        const { result } = renderHook(() => useOrder('order-1'), {
            wrapper: createWrapper()
        })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(purchaseApi.getOrderByID).toHaveBeenCalledTimes(1)
    })
    it('should retry on 500 error', async () => {
        vi.mocked(purchaseApi.getOrderByID).mockRejectedValue({
            status: 10000,
            code: 'INTERNAL_SERVER_ERROR'
        })

        const { result } = renderHook(() => useOrder('order-1'), {
            wrapper: createWrapper()
        })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(purchaseApi.getOrderByID).toHaveBeenCalledTimes(4)
    })
    it('should retry on network error', async () => {
        vi.mocked(purchaseApi.getOrderByID).mockRejectedValue({
            code: 'NETWORK_ERROR'
        })

        const { result } = renderHook(() => useOrder('order-1'), {
            wrapper: createWrapper()
        })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(purchaseApi.getOrderByID).toHaveBeenCalledTimes(4)
    })
    it('should not fetch order when order id is empty', async () => {
        const { result } = renderHook(() => useOrder(''), {
            wrapper: createWrapper()
        })
        expect(result.current.fetchStatus).toBe('idle')
        expect(purchaseApi.getOrderByID).not.toHaveBeenCalled()
    })
})