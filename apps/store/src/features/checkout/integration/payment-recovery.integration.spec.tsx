
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import usePaymentLogic from '../hooks/use-payment-logic'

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

describe('Payment Recovery Integration', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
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

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'paid' }] },
            })

        mocks.paymentCheckout.mockRejectedValue({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })
    })

    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should recover payment status after network error', async () => {
        const { result } = renderHook(
            () => usePaymentLogic(),
            { wrapper }
        )

        await waitFor(() => {
            expect(result.current.data?.data.id).toBe('order-1')
        })

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.paymentCheckout).toHaveBeenCalledOnce()

        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')

        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()

        expect(result.current.isPaying).toBe(false)
    })
})
