
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createElement, type ReactNode } from 'react'
import useOrderLogic from '../hooks/use-order-logic'
import { purchaseApi } from '@/features/orders/services/orders.services'
import { useCartQuoteActions } from '@/features/cart/stores/quote-store'
import { useAuthState } from '@/features/auth/stores/auth-store'

const mocks = vi.hoisted(() => ({
    createOrder: vi.fn(),
    createQuote: vi.fn(),
    useCart: vi.fn(),
    mutateAsync: vi.fn(),
    routerReplace: vi.fn(),
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        createOrder: mocks.createOrder,
        createQuote: mocks.createQuote,
    }
}))

vi.mock('@/features/cart/hooks/use-cart', () => ({
    default: mocks.useCart,
}))

vi.mock('@/features/cart/hooks/use-cart-remove', () => ({
    default: () => ({
        deleteMutation: {
            mutateAsync: mocks.mutateAsync,
        },
    })
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: mocks.routerReplace,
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

describe('Order Creation Integration', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()
        localStorage.clear()

        useAuthState.setState({ lock: false })

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            }
        })

        mocks.useCart.mockReturnValue({
            data: { data: { items: [] } },
            isLoading: false,
            isFetching: false,
        })

        mocks.createOrder.mockResolvedValue({
            data: {
                data: {
                    id: 'order-1',
                },
            },
        })

        mocks.createQuote.mockResolvedValue({
            data: {},
        })
    })

    const wrapper = ({ children }: { children: ReactNode }) => (
        createElement(QueryClientProvider, {
            client: queryClient,
            children,
        })
    )

    it('should create order from existing quote and navigate to payment', async () => {
        const { result: quoteActions } = renderHook(
            () => useCartQuoteActions()
        )

        act(() => {
            quoteActions.current.setQuote({
                id: 'quote-1',
            } as never)
        })

        const { result } = renderHook(
            () => useOrderLogic(),
            { wrapper }
        )

        await waitFor(() => {
            expect(result.current.quote).toBeTruthy()
        })

        expect(mocks.createQuote).not.toHaveBeenCalled()

        await act(async () => {
            await result.current.createHandler()
        })

        expect(mocks.createOrder).toHaveBeenCalledOnce()
        expect(mocks.routerReplace).toHaveBeenCalledWith(
            '/checkout/order-1/payment'
        )
        expect(result.current.orderLoading).toBe(false)
    })
})
