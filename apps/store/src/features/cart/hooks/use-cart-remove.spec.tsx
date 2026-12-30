import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useCartRemove from './use-cart-remove'
import { cartApi } from '../services/cart.service'
import React from 'react'

const { removeFromCartMock, setLockMock, setDeletingMock } = vi.hoisted(() => ({
    removeFromCartMock: vi.fn(),
    setLockMock: vi.fn(),
    setDeletingMock: vi.fn()
}))

vi.mock('../services/cart.service', () => ({
    cartApi: {
        removeFromCart: removeFromCartMock
    }
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useAuthStateActions: () => ({ setLock: setLockMock })
}))

vi.mock('../stores/deleting-store', () => ({
    useIsDeletingActions: () => ({ setDeleting: setDeletingMock })
}))

vi.mock('@/features/auth/components/sync', () => ({
    cartSignalKey: 'cart-signal',
    lockSignalKey: 'lock-signal'
}))

const { setQuoteMock } = vi.hoisted(() => ({
    setQuoteMock: vi.fn()
}))

vi.mock('../stores/quote-store', () => ({
    useCartQuoteActions: () => ({ setQuote: setQuoteMock })
}))

describe('useCartRemove', () => {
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

    it('should remove cart item successfully', async () => {
        removeFromCartMock.mockResolvedValue({ data: null })

        const { result } = renderHook(() => useCartRemove(), { wrapper })

        await act(async () => {
            await result.current.deleteMutation.mutateAsync('p1')
        })

        expect(removeFromCartMock).toHaveBeenCalledWith('p1')
        expect(localStorage.getItem('cart-signal')).toBeTruthy()
        expect(localStorage.getItem('lock-signal')).toBe('0')
        expect(setLockMock).toHaveBeenNthCalledWith(1, true)
        expect(setLockMock).toHaveBeenNthCalledWith(2, false)
        expect(setDeletingMock).toHaveBeenNthCalledWith(1, true)
        expect(setDeletingMock).toHaveBeenNthCalledWith(2, false)
        expect(result.current.deleteLoading).toBe(false)
        expect(setQuoteMock).toHaveBeenCalledWith(null)
    })

    it('should keep loading and lock active while mutation is pending', async () => {
        let resolveRemove!: (value: unknown) => void

        removeFromCartMock.mockImplementation(() => new Promise(resolve => {
            resolveRemove = resolve
        }))

        const { result } = renderHook(() => useCartRemove(), { wrapper })

        let mutationPromise: Promise<unknown>

        act(() => {
            mutationPromise = result.current.deleteMutation.mutateAsync('p1')
        })

        await waitFor(() => {
            expect(removeFromCartMock).toHaveBeenCalledOnce()
        })

        expect(result.current.deleteLoading).toBe(true)
        expect(localStorage.getItem('lock-signal')).toBe('1')
        expect(setLockMock).toHaveBeenCalledWith(true)
        expect(setDeletingMock).toHaveBeenCalledWith(true)

        await act(async () => {
            resolveRemove!({ data: null })
            await mutationPromise!
        })

        expect(result.current.deleteLoading).toBe(false)
        expect(localStorage.getItem('lock-signal')).toBe('0')
        expect(setDeletingMock).toHaveBeenLastCalledWith(false)
    })

    it('should release lock when mutation fails', async () => {
        removeFromCartMock.mockRejectedValue(new Error('API Error'))

        const { result } = renderHook(() => useCartRemove(), { wrapper })

        await act(async () => {
            await expect(
                result.current.deleteMutation.mutateAsync('p1')
            ).rejects.toThrow('API Error')
        })

        expect(localStorage.getItem('lock-signal')).toBe('0')
        expect(setLockMock).toHaveBeenNthCalledWith(1, true)
        expect(setLockMock).toHaveBeenNthCalledWith(2, false)
        expect(setDeletingMock).toHaveBeenNthCalledWith(1, true)
        expect(setDeletingMock).toHaveBeenNthCalledWith(2, false)
        expect(result.current.deleteLoading).toBe(false)
    })

})