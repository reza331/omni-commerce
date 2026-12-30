import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useCartMutation from './use-cart-mutation'
import { cartApi } from '../services/cart.service'
import { productsApi } from '@/features/products/services/product.service'
import React from 'react'

const { addToCartMock, getOneByIDMock, setLockMock } = vi.hoisted(() => ({
    addToCartMock: vi.fn(),
    getOneByIDMock: vi.fn(),
    setLockMock: vi.fn()
}))

vi.mock('../services/cart.service', () => ({
    cartApi: {
        addToCart: addToCartMock
    }
}))

vi.mock('@/features/products/services/product.service', () => ({
    productsApi: {
        getOneByID: getOneByIDMock
    }
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useAuthStateActions: () => ({ setLock: setLockMock }),
    useHasAuthCookies: () => true
}))

vi.mock('@/features/auth/components/sync', () => ({
    cartSignalKey: 'cart-signal',
    lockSignalKey: 'lock-signal'
}))

vi.mock('@/shared/components/toasts/normal-toast', () => ({
    default: () => null
}))

vi.mock('@/shared/components/toasts/error-toast', () => ({
    default: () => null
}))

vi.mock('sonner', () => ({
    toast: {
        custom: vi.fn()
    }
}))

const { setQuoteMock } = vi.hoisted(() => ({
    setQuoteMock: vi.fn()
}))

vi.mock('../stores/quote-store', () => ({
    useCartQuoteActions: () => ({ setQuote: setQuoteMock })
}))

describe('useCartMutation', () => {

    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        localStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false }
            }
        })

        queryClient.setQueryData(['cart'], {
            data: {
                items: []
            }
        })
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should add item to cart successfully', async () => {
        const item = {
            productId: 'p1',
            quantity: 2
        }

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        addToCartMock.mockResolvedValue({ data: item })

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await result.current.mutateAsync(item)
        })

        expect(getOneByIDMock).toHaveBeenCalledWith('p1')
        expect(addToCartMock).toHaveBeenCalledWith(item)
        expect(queryClient.getQueryState(['cart'])?.isInvalidated).toBe(true)
        expect(setQuoteMock).toHaveBeenCalledWith(null)
    })

    it('should prevent adding item when quantity exceeds stock', async () => {
        const item = {
            productId: 'p1',
            quantity: 5
        }

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 3
                }
            }
        })

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await expect(result.current.mutateAsync(item)).rejects.toThrow()
        })

        expect(getOneByIDMock).toHaveBeenCalledWith('p1')
        expect(addToCartMock).not.toHaveBeenCalled()
        expect(result.current.isError).toBe(true)
    })

    it('should rollback cart when adding item fails', async () => {

        const initialCart = {
            items: []
        }

        queryClient.setQueryData(['cart'], {
            data: initialCart
        })

        const item = {
            productId: 'p1',
            quantity: 2
        }

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        addToCartMock.mockRejectedValue(new Error('Add to cart failed'))

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await expect(result.current.mutateAsync(item)).rejects.toThrow()
        })

        expect(queryClient.getQueryData(['cart'])).toEqual({
            data: initialCart
        })
    })

    it('should optimistically update cart before API response', async () => {
        const item = {
            productId: 'p1',
            quantity: 2
        }

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        let resolveAdd!: (value: unknown) => void

        addToCartMock.mockImplementation(() => new Promise(resolve => {
            resolveAdd = resolve
        }))

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        let mutationPromise: Promise<unknown>

        act(() => {
            mutationPromise = result.current.mutateAsync(item)
        })

        await waitFor(() => {
            expect(addToCartMock).toHaveBeenCalledOnce()
        })

        expect(queryClient.getQueryData(['cart'])).toEqual({
            data: {
                items: [item]
            }
        })

        await act(async () => {
            resolveAdd!({ data: item })
            await mutationPromise!
        })
    })

    it('should optimistically increase existing cart item quantity', async () => {
        const existingItem = {
            productId: 'p1',
            quantity: 2
        }

        const updatedItem = {
            productId: 'p1',
            quantity: 3
        }

        queryClient.setQueryData(['cart'], {
            data: {
                items: [existingItem]
            }
        })

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        let resolveAdd!: (value: unknown) => void

        addToCartMock.mockImplementation(() => new Promise(resolve => {
            resolveAdd = resolve
        }))

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        let mutationPromise: Promise<unknown>

        act(() => {
            mutationPromise = result.current.mutateAsync(updatedItem)
        })

        await waitFor(() => {
            expect(addToCartMock).toHaveBeenCalledOnce()
        })

        expect(queryClient.getQueryData(['cart'])).toEqual({
            data: {
                items: [{
                    productId: 'p1',
                    quantity: 5
                }]
            }
        })

        await act(async () => {
            resolveAdd!({ data: updatedItem })
            await mutationPromise!
        })
    })

    it('should rollback existing cart item quantity when adding fails', async () => {
        const existingItem = {
            productId: 'p1',
            quantity: 2
        }

        const addedItem = {
            productId: 'p1',
            quantity: 3
        }

        queryClient.setQueryData(['cart'], {
            data: {
                items: [existingItem]
            }
        })

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        addToCartMock.mockRejectedValue(new Error('Add to cart failed'))

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await expect(result.current.mutateAsync(addedItem)).rejects.toThrow()
        })

        expect(queryClient.getQueryData(['cart'])).toEqual({
            data: {
                items: [existingItem]
            }
        })
    })

    it('should not add item when fetching product fails', async () => {
        const item = {
            productId: 'p1',
            quantity: 2
        }

        getOneByIDMock.mockRejectedValue(new Error('Failed to fetch product'))

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await expect(result.current.mutateAsync(item)).rejects.toThrow()
        })

        expect(getOneByIDMock).toHaveBeenCalledWith('p1')
        expect(addToCartMock).not.toHaveBeenCalled()
    })

    it('should prevent adding item when total quantity exceeds stock', async () => {
        const existingItem = {
            productId: 'p1',
            quantity: 8
        }

        const addedItem = {
            productId: 'p1',
            quantity: 3
        }

        queryClient.setQueryData(['cart'], {
            data: {
                items: [existingItem]
            }
        })

        getOneByIDMock.mockResolvedValue({
            data: {
                data: {
                    available: 10
                }
            }
        })

        const { result } = renderHook(() => useCartMutation(), { wrapper })

        await act(async () => {
            await expect(result.current.mutateAsync(addedItem)).rejects.toThrow()
        })

        expect(getOneByIDMock).toHaveBeenCalledWith('p1')
        expect(addToCartMock).not.toHaveBeenCalled()
    })

})