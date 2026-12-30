
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useQuotelogic from '@/features/cart/hooks/use-quote-logic'
import { useCartQuote, resetQuoteStore } from '@/features/cart/stores/quote-store'
import { purchaseApi } from '@/features/orders/services/orders.services'
import React from 'react'

const mocks = vi.hoisted(() => ({
    createQuote: vi.fn(),
    showModal: vi.fn(),
    isDeleting: vi.fn(),
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        createQuote: mocks.createQuote,
    }
}))

vi.mock('../stores/deleting-store', () => ({
    useIsDeleting: () => false,
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: vi.fn(),
    })
}))

vi.mock('sonner', () => ({
    toast: {
        custom: vi.fn(),
    }
}))

vi.mock('@/shared/components/toasts/error-toast', () => ({
    default: () => null,
}))

describe('Cart Quote Integration', () => {
    let queryClient: QueryClient

    const quoteResponse = {
        data: {
            id: 'quote-1',
            currency: 'IRR',
            lines: [],
            fulfillmentGroups: [],
        }
    }

    beforeEach(() => {
        vi.clearAllMocks()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            }
        })

        mocks.createQuote.mockResolvedValue({
            data: quoteResponse,
        })

        resetQuoteStore()
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should store quote after successful quote creation', async () => {
        const { result } = renderHook(
            () => ({
                logic: useQuotelogic(),
                quote: useCartQuote(),
            }),
            { wrapper }
        )

        await act(async () => {
            await result.current.logic.createQuote()
        })

        await waitFor(() => {
            expect(result.current.quote).toEqual(quoteResponse)
        })

        expect(mocks.createQuote).toHaveBeenCalledOnce()
        expect(result.current.logic.quoteLoading).toBe(false)
        expect(result.current.logic.isError).toBe(false)
    })
})
