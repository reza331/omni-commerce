import { describe, it, expect, vi, beforeEach } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createElement, type ReactNode } from 'react'
import useOrders from './use-orders'
import { purchaseApi } from '../services/orders.services'

vi.mock('../services/orders.services', () => ({
    purchaseApi: {
        getOrders: vi.fn(),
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

describe('useOrders', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should fetch the first page of orders', async () => {
        vi.mocked(purchaseApi.getOrders).mockResolvedValueOnce({
            data: {
                data: {
                    items: [],
                    nextCursor: 'cursor-2',
                },
            },
        } as never)

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(purchaseApi.getOrders).toHaveBeenCalledWith(
            'cursor=0&',
            expect.any(AbortSignal)
        )

        expect(result.current.data?.pages[0]).toEqual({
            data: {
                items: [],
                nextCursor: 'cursor-2',
            },
        })
    })

    it('should fetch the next page using nextCursor', async () => {
        vi.mocked(purchaseApi.getOrders)
            .mockResolvedValueOnce({
                data: {
                    data: {
                        items: [{ id: 'order-1' }],
                        nextCursor: 'cursor-2',
                    },
                },
            } as never)
            .mockResolvedValueOnce({
                data: {
                    data: {
                        items: [{ id: 'order-2' }],
                        nextCursor: null,
                    },
                },
            } as never)

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })


        expect(result.current.hasNextPage).toBe(true)

        await act(async () => {
            await result.current.fetchNextPage()
        })

        await waitFor(() => {
            expect(result.current.data?.pages).toHaveLength(2)
        })

        expect(purchaseApi.getOrders).toHaveBeenNthCalledWith(
            2,
            'cursor=cursor-2&',
            expect.any(AbortSignal)
        )
    })

    it('should not have next page when nextCursor is null', async () => {
        vi.mocked(purchaseApi.getOrders).mockResolvedValueOnce({
            data: {
                data: {
                    items: [{ id: 'order-1' }],
                    nextCursor: null,
                },
            },
        } as never)

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.hasNextPage).toBe(false)
        expect(result.current.fetchNextPage).toBeDefined()
    })

    it('should retry when request fails with 500', async () => {
        vi.mocked(purchaseApi.getOrders)
            .mockRejectedValueOnce({ status: 500 })
            .mockResolvedValueOnce({
                data: {
                    data: {
                        items: [],
                        nextCursor: null,
                    },
                },
            } as never)

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(purchaseApi.getOrders).toHaveBeenCalledTimes(2)
    })

    it('should not retry when request fails with 404', async () => {
        vi.mocked(purchaseApi.getOrders).mockRejectedValueOnce({
            status: 404,
        })

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(purchaseApi.getOrders).toHaveBeenCalledTimes(1)
    })

    it('should retry when request fails with NETWORK_ERROR', async () => {
        vi.mocked(purchaseApi.getOrders)
            .mockRejectedValueOnce({
                code: 'NETWORK_ERROR',
            })
            .mockResolvedValueOnce({
                data: {
                    data: {
                        items: [],
                        nextCursor: null,
                    },
                },
            } as never)

        const { result } = renderHook(() => useOrders(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(purchaseApi.getOrders).toHaveBeenCalledTimes(2)
    })
})