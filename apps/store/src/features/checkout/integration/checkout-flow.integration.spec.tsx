import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import useOrderLogic from '../hooks/use-order-logic'
import usePaymentLogic from '../hooks/use-payment-logic'
import { useCartQuoteActions, useCartQuote } from '@/features/cart/stores/quote-store'

const mocks = vi.hoisted(() => ({
    createOrder: vi.fn(),
    getOrderByID: vi.fn(),
    getPaymentsByOrder: vi.fn(),
    paymentCheckout: vi.fn(),
    routerReplace: vi.fn(),
    deleteMutation: vi.fn(),
    useCart: vi.fn(),
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        createOrder: mocks.createOrder,
        getOrderByID: mocks.getOrderByID,
        getPaymentsByOrder: mocks.getPaymentsByOrder,
        paymentCheckout: mocks.paymentCheckout,
    },
}))

vi.mock('@/features/cart/hooks/use-cart', () => ({
    default: mocks.useCart,
}))

vi.mock('@/features/cart/hooks/use-cart-remove', () => ({
    default: () => ({
        deleteMutation: {
            mutateAsync: mocks.deleteMutation,
        },
    }),
}))

vi.mock('@/features/cart/hooks/use-quote-logic', () => ({
    default: () => ({
        createQuote: vi.fn(),
        quoteLoading: false,
        isError: false,
        emptyCartError: false,
    }),
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useLock: () => false,
}))

vi.mock('next/navigation', () => ({
    useParams: () => ({ order_id: 'order-1' }),
    useRouter: () => ({
        replace: mocks.routerReplace,
    }),
}))

vi.mock('sonner', () => ({
    toast: {
        custom: vi.fn(),
    },
}))

vi.mock('@/shared/components/toasts/error-toast', () => ({
    default: () => null,
}))

vi.mock('@/shared/components/toasts/normal-toast', () => ({
    default: () => null,
}))

describe('Checkout Flow Integration', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()
        localStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
            },
        })

        const quoteActions = renderHook(() => useCartQuoteActions())

        act(() => {
            quoteActions.result.current.setQuote({
                id: 'quote-1',
            } as never)
        })

        mocks.useCart.mockReturnValue({
            data: {
                data: {
                    items: [{ productId: 'p1' }],
                },
            },
            isLoading: false,
            isFetching: false,
        })

        mocks.deleteMutation.mockResolvedValue(undefined)

        mocks.createOrder.mockResolvedValue({
            data: {
                data: {
                    id: 'order-1',
                },
            },
        })

        mocks.getOrderByID.mockResolvedValue({
            data: {
                data: {
                    id: 'order-1',
                    paymentStatus: 'unpaid',
                },
            },
        })

        mocks.getPaymentsByOrder.mockResolvedValue({
            data: {
                data: [],
            },
        })

        mocks.paymentCheckout.mockResolvedValue({
            data: {
                data: {
                    status: 'paid',
                },
            },
        })
    })

    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should complete order creation and payment successfully', async () => {
        const orderHook = renderHook(
            () => useOrderLogic(),
            { wrapper }
        )

        const quoteHook = renderHook(() => useCartQuote())

        expect(quoteHook.result.current).toEqual({ id: 'quote-1' })

        await act(async () => {
            await orderHook.result.current.createHandler()
        })

        expect(mocks.createOrder).toHaveBeenCalledOnce()
        expect(mocks.routerReplace).toHaveBeenCalledWith(
            '/checkout/order-1/payment'
        )

        expect(mocks.deleteMutation).toHaveBeenCalledWith('p1')

        const paymentHook = renderHook(
            () => usePaymentLogic(),
            { wrapper }
        )

        await waitFor(() => {
            expect(paymentHook.result.current.data?.data.id).toBe('order-1')
        })

        await act(async () => {
            await paymentHook.result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledWith('order-1')

        expect(mocks.paymentCheckout).toHaveBeenCalledWith(
            {
                orderId: 'order-1',
                method: 'gateway',
                simulateOutcome: 'paid',
            },
            expect.any(String)
        )

        expect(mocks.routerReplace).toHaveBeenLastCalledWith('/orders')

        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
        expect(paymentHook.result.current.isPaying).toBe(false)
    })
})