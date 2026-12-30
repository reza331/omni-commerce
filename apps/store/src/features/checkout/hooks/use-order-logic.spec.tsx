import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createElement, type ReactNode } from 'react'
import useOrderLogic from './use-order-logic'
import { productsSignalKey } from '@/features/auth/components/sync'
import { purchaseApi } from '@/features/orders/services/orders.services'

const mocks = vi.hoisted(() => ({
    createOrder: vi.fn(),
    createQuote: vi.fn(),
    useCart: vi.fn(),
    useCartRemove: vi.fn(),
    useCartQuote: vi.fn(),
    useLock: vi.fn(),
    routerReplace: vi.fn(),
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        createOrder: mocks.createOrder,
    }
}))

vi.mock('@/features/cart/hooks/use-quote-logic', () => ({
    default: () => ({
        createQuote: mocks.createQuote,
        quoteLoading: false,
        isError: false,
        emptyCartError: false,
    })
}))

vi.mock('@/features/cart/hooks/use-cart', () => ({
    default: mocks.useCart,
}))

vi.mock('@/features/cart/hooks/use-cart-remove', () => ({
    default: mocks.useCartRemove,
}))

vi.mock('@/features/cart/stores/quote-store', () => ({
    useCartQuote: mocks.useCartQuote,
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useLock: mocks.useLock,
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: mocks.routerReplace,
    })
}))

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            }
        }
    })

    return ({ children }: { children: ReactNode }) =>
        createElement(QueryClientProvider, {
            client: queryClient,
            children
        })
}

describe('useOrderLogic', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()

        mocks.useCart.mockReturnValue({
            data: { data: { items: [] } },
            isLoading: false,
            isFetching: false,
        })

        mocks.useCartRemove.mockReturnValue({
            deleteMutation: {
                mutateAsync: vi.fn(),
            }
        })

        mocks.useCartQuote.mockReturnValue({
            id: 'quote-1',
        })

        mocks.useLock.mockReturnValue(false)
    })


    it('should reuse the same idempotency key after order creation fails', async () => {
        mocks.createOrder
            .mockRejectedValueOnce(new Error('Server error'))
            .mockResolvedValueOnce({
                data: {
                    data: {
                        id: 'order-1',
                    }
                }
            })

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        const firstKey = sessionStorage.getItem('order-idemKey')

        expect(firstKey).toBeTruthy()

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.createOrder).toHaveBeenNthCalledWith(1, firstKey)
        expect(mocks.createOrder).toHaveBeenNthCalledWith(2, firstKey)
        expect(sessionStorage.getItem('order-idemKey')).toBeNull()
        expect(mocks.routerReplace).toHaveBeenCalledWith(
            '/checkout/order-1/payment'
        )
    })

    it('should invalidate products and notify other tabs after order creation', async () => {
        mocks.createOrder.mockResolvedValueOnce({
            data: {
                data: {
                    id: 'order-1',
                }
            }
        })

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(localStorage.getItem(productsSignalKey)).toBeTruthy()
    })

    it('should not navigate when order creation fails', async () => {
        mocks.createOrder.mockRejectedValueOnce(new Error('Server error'))

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(sessionStorage.getItem('order-idemKey')).toBeTruthy()
    })

    it('should not create order when lock is active', async () => {
        mocks.useLock.mockReturnValue(true)

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.createOrder).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
    })

    it('should not create order while cart is loading', async () => {
        mocks.useCart.mockReturnValue({
            data: { data: { items: [] } },
            isLoading: true,
            isFetching: false,
        })

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.createOrder).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
    })

    it('should prevent duplicate order creation while loading', async () => {
        let resolveOrder!: (value: unknown) => void

        mocks.createOrder.mockImplementationOnce(
            () => new Promise(resolve => {
                resolveOrder = resolve
            })
        )

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        let firstRequest!: Promise<void>

        await act(async () => {
            firstRequest = result.current.createHandler()
            await Promise.resolve()
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.createOrder).toHaveBeenCalledTimes(1)

        await act(async () => {
            resolveOrder({
                data: {
                    data: {
                        id: 'order-1',
                    }
                }
            })
            await firstRequest
        })
    })

    it('should clear cart after successful order creation', async () => {
        const mutateAsync = vi.fn().mockResolvedValue(undefined)

        mocks.useCart.mockReturnValue({
            data: {
                data: {
                    items: [
                        { productId: 'p1' },
                        { productId: 'p2' },
                    ],
                },
            },
            isLoading: false,
            isFetching: false,
        })

        mocks.useCartRemove.mockReturnValue({
            deleteMutation: { mutateAsync },
        })

        mocks.createOrder.mockResolvedValueOnce({
            data: {
                data: {
                    id: 'order-1',
                },
            },
        })

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mutateAsync).toHaveBeenCalledTimes(2)
        expect(mutateAsync).toHaveBeenNthCalledWith(1, 'p1')
        expect(mutateAsync).toHaveBeenNthCalledWith(2, 'p2')
    })

    it('should continue clearing cart when one item removal fails', async () => {
        const mutateAsync = vi.fn()
            .mockRejectedValueOnce(new Error('Delete failed'))
            .mockResolvedValueOnce(undefined)

        mocks.useCart.mockReturnValue({
            data: {
                data: {
                    items: [
                        { productId: 'p1' },
                        { productId: 'p2' },
                    ],
                },
            },
            isLoading: false,
            isFetching: false,
        })

        mocks.useCartRemove.mockReturnValue({
            deleteMutation: { mutateAsync },
        })

        mocks.createOrder.mockResolvedValueOnce({
            data: {
                data: {
                    id: 'order-1',
                },
            },
        })

        const { result } = renderHook(() => useOrderLogic(), {
            wrapper: createWrapper(),
        })

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mutateAsync).toHaveBeenCalledTimes(2)
        expect(mutateAsync).toHaveBeenNthCalledWith(1, 'p1')
        expect(mutateAsync).toHaveBeenNthCalledWith(2, 'p2')
        expect(mocks.routerReplace).toHaveBeenCalledWith(
            '/checkout/order-1/payment'
        )
    })

})