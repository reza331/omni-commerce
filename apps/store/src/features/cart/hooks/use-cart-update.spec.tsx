import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useCartUpdate from './use-cart-update'
import { cartApi } from '../services/cart.service'
import React from 'react'

const { updateCartMock, setLockMock } = vi.hoisted(() => ({
    updateCartMock: vi.fn(),
    setLockMock: vi.fn()
}))

vi.mock('../services/cart.service', () => ({
    cartApi: {
        updateCart: updateCartMock
    }
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useAuthStateActions: () => ({ setLock: setLockMock })
}))

vi.mock('@/features/auth/components/sync', () => ({
    cartSignalKey: 'cart-signal',
    lockSignalKey: 'lock-signal'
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

describe('useCartUpdate', () => {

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

    it('should update cart item successfully', async () => {
        const item = {
            productId: 'p1',
            quantity: 3
        }

        updateCartMock.mockResolvedValue({ data: item })

        const { result } = renderHook(() => useCartUpdate(), { wrapper })

        await act(async () => {
            await result.current.cartUpdateMutation.mutateAsync(item)
        })

        expect(updateCartMock).toHaveBeenCalledWith(item)
        expect(updateCartMock).toHaveBeenCalledOnce()

        expect(localStorage.getItem('cart-signal')).toBeTruthy()
        expect(localStorage.getItem('lock-signal')).toBe('0')

        expect(setLockMock).toHaveBeenCalledWith(true)
        expect(setLockMock).toHaveBeenCalledWith(false)

        expect(result.current.isUpdating).toBe(false)
        expect(queryClient.getQueryState(['cart'])?.isInvalidated).toBe(true)
        expect(setQuoteMock).toHaveBeenCalledWith(null)
    })

    it('should handle update error and release lock', async () => {
        const item = {
            productId: 'p1',
            quantity: 3
        }

        updateCartMock.mockRejectedValue(new Error('Update failed'))

        const { result } = renderHook(() => useCartUpdate(), { wrapper })

        await act(async () => {
            await expect(
                result.current.cartUpdateMutation.mutateAsync(item)
            ).rejects.toThrow()
        })

        expect(updateCartMock).toHaveBeenCalledOnce()
        expect(setLockMock).toHaveBeenCalledWith(true)
        expect(setLockMock).toHaveBeenCalledWith(false)
        expect(result.current.isUpdating).toBe(false)
    })

    it('should set isUpdating to true while mutation is pending', async () => {
        const item = {
            productId: 'p1',
            quantity: 3
        }

        let resolveUpdate!: (value: unknown) => void

        updateCartMock.mockImplementation(() => new Promise(resolve => {
            resolveUpdate = resolve
        }))

        const { result } = renderHook(() => useCartUpdate(), { wrapper })

        let mutationPromise: Promise<unknown>

        act(() => {
            mutationPromise = result.current.cartUpdateMutation.mutateAsync(item)
        })

        await waitFor(() => {
            expect(updateCartMock).toHaveBeenCalledOnce()
        })

        expect(result.current.isUpdating).toBe(true)

        await act(async () => {
            resolveUpdate!({ data: item })
            await mutationPromise!
        })

        expect(result.current.isUpdating).toBe(false)
    })

    it('should keep lock active until all mutations are settled', async () => {
        const item1 = {
            productId: 'p1',
            quantity: 2
        }

        const item2 = {
            productId: 'p2',
            quantity: 3
        }

        let resolveFirst!: (value: unknown) => void
        let resolveSecond!: (value: unknown) => void

        updateCartMock
            .mockImplementationOnce(() => new Promise(resolve => {
                resolveFirst = resolve
            }))
            .mockImplementationOnce(() => new Promise(resolve => {
                resolveSecond = resolve
            }))

        const { result } = renderHook(() => useCartUpdate(), { wrapper })

        let firstPromise: Promise<unknown>
        let secondPromise: Promise<unknown>

        act(() => {
            firstPromise = result.current.cartUpdateMutation.mutateAsync(item1)
            secondPromise = result.current.cartUpdateMutation.mutateAsync(item2)
        })

        await waitFor(() => {
            expect(updateCartMock).toHaveBeenCalledTimes(2)
        })

        expect(result.current.isUpdating).toBe(true)
        expect(localStorage.getItem('lock-signal')).toBe('1')
        expect(setLockMock).toHaveBeenCalledWith(true)

        await act(async () => {
            resolveFirst!({ data: item1 })
            await firstPromise!
        })

        expect(result.current.isUpdating).toBe(true)
        expect(localStorage.getItem('lock-signal')).toBe('1')

        await act(async () => {
            resolveSecond!({ data: item2 })
            await secondPromise!
        })

        expect(result.current.isUpdating).toBe(false)
        expect(localStorage.getItem('lock-signal')).toBe('0')
        expect(setLockMock).toHaveBeenCalledWith(false)
    })

})