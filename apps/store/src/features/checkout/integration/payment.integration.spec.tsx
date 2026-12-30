
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import usePaymentLogic from '../hooks/use-payment-logic'
import { purchaseApi } from '@/features/orders/services/orders.services'

const mocks = vi.hoisted(() => ({
    getOrderByID: vi.fn(),
    getPaymentsByOrder: vi.fn(),
    paymentCheckout: vi.fn(),
    routerReplace: vi.fn(),
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        getOrderByID: mocks.getOrderByID,
        getPaymentsByOrder: mocks.getPaymentsByOrder,
        paymentCheckout: mocks.paymentCheckout,
    }
}))

vi.mock('next/navigation', () => ({
    useParams: () => ({ order_id: 'order-1' }),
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

vi.mock('@/shared/components/toasts/normal-toast', () => ({
    default: () => null,
}))

describe('Payment Integration', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false,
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
            data: {},
        })
    })

    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should fetch order and complete payment successfully', async () => {
        const { result } = renderHook(
            () => usePaymentLogic(),
            { wrapper }
        )

        await waitFor(() => {
            expect(result.current.data?.data.id).toBe('order-1')
        })

        expect(mocks.getOrderByID).toHaveBeenCalledWith(
            'order-1',
            expect.any(AbortSignal)
        )

        await act(async () => {
            await result.current.pay()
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

        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(result.current.isPaying).toBe(false)
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })
})
