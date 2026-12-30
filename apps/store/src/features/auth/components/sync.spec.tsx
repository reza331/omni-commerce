import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Sync, { authSignalKey, cartSignalKey, lockSignalKey } from './sync'
import React from 'react'

const { setQuoteMock, setLockMock } = vi.hoisted(() => ({
    setQuoteMock: vi.fn(),
    setLockMock: vi.fn()
}))

vi.mock('@/features/cart/stores/quote-store', () => ({
    useCartQuoteActions: () => ({ setQuote: setQuoteMock })
}))

vi.mock('../stores/auth-store', () => ({
    useAuthStateActions: () => ({ setLock: setLockMock })
}))

describe('Sync', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false }
            }
        })
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should clear quote and refetch cart on cart storage event', () => {
        const refetchSpy = vi.spyOn(queryClient, 'refetchQueries')

        render(<Sync><div>Test</div></Sync>, { wrapper })

        window.dispatchEvent(new StorageEvent('storage', {
            key: cartSignalKey,
            newValue: 'new-cart-signal'
        }))

        expect(setQuoteMock).toHaveBeenCalledWith(null)
        expect(refetchSpy).toHaveBeenCalledWith({
            queryKey: ['cart']
        })
    })
})