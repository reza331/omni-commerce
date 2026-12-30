import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import usePaymentLogic from './use-payment-logic'
import { purchaseApi } from '@/features/orders/services/orders.services'

const mocks = vi.hoisted(() => ({
    getPaymentsByOrder: vi.fn(),
    paymentCheckout: vi.fn(),
    useOrder: vi.fn(),
    routerReplace: vi.fn(),
    toastCustom: vi.fn(),
    orderId: 'order-1',
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        getPaymentsByOrder: mocks.getPaymentsByOrder,
        paymentCheckout: mocks.paymentCheckout,
    }
}))

vi.mock('@/features/orders/hooks/use-order', () => ({
    default: mocks.useOrder,
}))

vi.mock('next/navigation', () => ({
    useParams: () => ({ order_id: mocks.orderId }),
    useRouter: () => ({
        replace: mocks.routerReplace,
    })
}))

vi.mock('sonner', () => ({
    toast: {
        custom: mocks.toastCustom,
    }
}))

describe('usePaymentLogic', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        sessionStorage.clear()

        mocks.useOrder.mockReturnValue({
            data: null,
            error: null,
            isLoading: false,
            isError: false,
            refetch: vi.fn(),
        })

        mocks.getPaymentsByOrder.mockResolvedValue({
            data: { data: [] },
        })

        mocks.paymentCheckout.mockResolvedValue({})
    })

    it('should complete payment successfully', async () => {
        const { result } = renderHook(() => usePaymentLogic())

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
        expect(sessionStorage.getItem('payment-idempotency-order-1')).toBeNull()
    })

    it('should not checkout when payment is already paid', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.getPaymentsByOrder.mockResolvedValueOnce({
            data: {
                data: [{ status: 'paid' }],
            },
        })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(1)
        expect(mocks.paymentCheckout).not.toHaveBeenCalled()
        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should not checkout when previous payment is pending', async () => {

        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.getPaymentsByOrder.mockResolvedValueOnce({
            data: {
                data: [{ status: 'pending' }],
            },
        })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.paymentCheckout).not.toHaveBeenCalled()
        expect(result.current.isPaying).toBe(false)
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBe('existing-key')
    })

    it('should not checkout when previous payment has failed', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.getPaymentsByOrder.mockResolvedValueOnce({
            data: {
                data: [{ status: 'failed' }],
            },
        })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.paymentCheckout).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should not checkout when previous payment status is unknown', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.getPaymentsByOrder.mockResolvedValueOnce({
            data: {
                data: [{ status: 'processing' }],
            },
        })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.paymentCheckout).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBe('existing-key')
    })

    it('should not checkout when payment status check fails', async () => {
        mocks.getPaymentsByOrder.mockRejectedValueOnce(
            new Error('Network error')
        )

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.paymentCheckout).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(result.current.isPaying).toBe(false)
    })

    it('should keep idempotency key when payment checkout fails', async () => {
        mocks.paymentCheckout.mockRejectedValueOnce(
            new Error('Payment error')
        )

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.paymentCheckout).toHaveBeenCalledTimes(1)
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeTruthy()
        expect(result.current.isPaying).toBe(false)
    })

    it('should recover payment status after network error', async () => {
        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'paid' }] },
            })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should recover payment status after ALREADY_PAID error', async () => {
        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Already paid',
            code: 'ALREADY_PAID',
            status: 409,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'paid' }] },
            })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should redirect to orders when recovered payment is pending', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'pending' }] },
            })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBe('existing-key')
    })

    it('should clear idempotency key when recovered payment has failed', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'failed' }] },
            })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should keep idempotency key when recovered payment status is unknown', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockResolvedValueOnce({
                data: { data: [{ status: 'unknown' }] },
            })

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBe('existing-key')
    })

    it('should keep idempotency key when payment recovery check fails', async () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.paymentCheckout.mockRejectedValueOnce({
            message: 'Network error',
            code: 'NETWORK_ERROR',
            status: 502,
        })

        mocks.getPaymentsByOrder
            .mockResolvedValueOnce({
                data: { data: [] },
            })
            .mockRejectedValueOnce(new Error('Recovery failed'))

        const { result } = renderHook(() => usePaymentLogic())

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(2)
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.toastCustom).toHaveBeenCalled()
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBe('existing-key')
    })

    it('should redirect to home when order is not found', () => {
        mocks.useOrder.mockReturnValue({
            data: null,
            error: {
                status: 404,
                message: 'Order not found',
            },
            isLoading: false,
            isError: true,
            refetch: vi.fn(),
        })

        renderHook(() => usePaymentLogic())

        expect(mocks.routerReplace).toHaveBeenCalledWith('/')
    })

    it('should redirect to home when access is forbidden', () => {
        mocks.useOrder.mockReturnValue({
            data: null,
            error: {
                status: 403,
                message: 'Forbidden',
            },
            isLoading: false,
            isError: true,
            refetch: vi.fn(),
        })

        renderHook(() => usePaymentLogic())

        expect(mocks.routerReplace).toHaveBeenCalledWith('/')
    })

    it('should redirect to login when unauthorized', () => {
        mocks.useOrder.mockReturnValue({
            data: null,
            error: {
                status: 401,
                message: 'Unauthorized',
            },
            isLoading: false,
            isError: true,
            refetch: vi.fn(),
        })

        renderHook(() => usePaymentLogic())

        expect(mocks.routerReplace).toHaveBeenCalledWith('/login')
    })

    it('should redirect to orders when order payment status is paid', () => {
        sessionStorage.setItem(
            'payment-idempotency-order-1',
            'existing-key'
        )

        mocks.useOrder.mockReturnValue({
            data: {
                data: {
                    paymentStatus: 'paid',
                },
            },
            error: null,
            isLoading: false,
            isError: false,
            refetch: vi.fn(),
        })

        renderHook(() => usePaymentLogic())

        expect(mocks.routerReplace).toHaveBeenCalledWith('/orders')
        expect(
            sessionStorage.getItem('payment-idempotency-order-1')
        ).toBeNull()
    })

    it('should prevent duplicate payment requests', async () => {
        let resolveStatus!: (value: {
            data: { data: [] }
        }) => void

        mocks.getPaymentsByOrder.mockReturnValue(
            new Promise((resolve) => {
                resolveStatus = resolve
            })
        )

        const { result } = renderHook(() => usePaymentLogic())

        let firstPayment!: Promise<void>

        act(() => {
            firstPayment = result.current.pay()
        })

        await act(async () => {
            await result.current.pay()
        })

        expect(mocks.getPaymentsByOrder).toHaveBeenCalledTimes(1)
        expect(mocks.paymentCheckout).not.toHaveBeenCalled()

        await act(async () => {
            resolveStatus({ data: { data: [] } })
            await firstPayment
        })

        expect(mocks.paymentCheckout).toHaveBeenCalledTimes(1)
    })
})