import useOrder from "@/features/orders/hooks/use-order"
import ErrorToast from "@/shared/components/toasts/error-toast"
import NormalToast from "@/shared/components/toasts/normal-toast"
import { purchaseApi } from "@/features/orders/services/orders.services"
import { isNormalizedError } from "@repo/shared"
import { useParams, useRouter } from "next/navigation"
import { createElement, useEffect, useState } from "react"
import { toast } from "sonner"

type PaymentStatus = 'paid' | 'pending' | 'failed' | 'unpaid' | 'unknown'

export default function usePaymentLogic() {

    const router = useRouter()
    const [isPaying, setIsPaying] = useState(false)
    const { order_id } = useParams()
    const { data, error, isLoading, isError, refetch } = useOrder(`${order_id ?? ''}`)
    const getPaymentStorageKey = () => `payment-idempotency-${order_id}`

    const getIdempotencyKey = () => {
        const storageKey = getPaymentStorageKey()
        let key = sessionStorage.getItem(storageKey)
        if (!key) {
            key = crypto.randomUUID()
            sessionStorage.setItem(storageKey, key)
        }
        return key
    }

    const clearPaymentKey = () => {
        sessionStorage.removeItem(getPaymentStorageKey())
    }

    const redirectToOrders = () => {
        router.replace('/orders')
    }

    const checkPaymentStatus = async (): Promise<PaymentStatus> => {
        const { data: payments } = await purchaseApi.getPaymentsByOrder(`${order_id}`)
        const payment = payments?.data.at(-1)
        if (!payment) return 'unpaid'
        if (payment.status === 'paid') return 'paid'
        if (payment.status === 'pending') return 'pending'
        if (payment.status === 'failed') return 'failed'
        return 'unknown'
    }

    const recoverPayment = async () => {
        try {
            const status = await checkPaymentStatus()
            if (status === 'paid') {
                clearPaymentKey()
                redirectToOrders()
                return
            }
            if (status === 'pending') {
                redirectToOrders()
                toast.custom(() => createElement(NormalToast, {
                    message: 'Your payment is still pending!'
                }))
                return
            }
            if (status === 'failed') {
                clearPaymentKey()
                toast.custom(() => createElement(ErrorToast, {
                    message: 'Payment failed. Please verify the status before retrying.'
                }))
                return
            }
            toast.custom(() => createElement(ErrorToast, {
                message: 'Payment status is unknown. Please check again.'
            }))
        } catch {
            toast.custom(() => createElement(ErrorToast, {
                message: 'Unable to verify payment status. Please check again.'
            }))
        }
    }

    const pay = async () => {
        if (isPaying) return
        setIsPaying(true)
        try {
            let status: PaymentStatus
            // Pre-flight status check
            try {
                status = await checkPaymentStatus()
            } catch {
                toast.custom(() => createElement(ErrorToast, {
                    message: 'Unable to verify payment status. Please try again.'
                }))
                return
            }
            if (status === 'paid') {
                clearPaymentKey()
                redirectToOrders()
                return
            }
            if (status === 'pending') {
                redirectToOrders()
                toast.custom(() => createElement(NormalToast, {
                    message: 'Your payment is still pending!'
                }))
                return
            }
            if (status === 'failed') {
                toast.custom(() => createElement(ErrorToast, {
                    message: 'Your payment is Failed!'
                }))
                clearPaymentKey()
                return
            }
            if (status === 'unknown') {
                toast.custom(() => createElement(ErrorToast, {
                    message: 'Unknown payment status. Please try again later.'
                }))
                return
            }
            const idempotencyKey = getIdempotencyKey()
            try {
                await purchaseApi.paymentCheckout({
                    orderId: `${order_id}`,
                    method: 'gateway',
                    simulateOutcome: 'paid'
                }, idempotencyKey)
                clearPaymentKey()
                redirectToOrders()
            } catch (error) {
                if (isNormalizedError(error)) {
                    if (error.status === 409 && error.code === 'ALREADY_PAID') {
                        await recoverPayment()
                        return
                    }
                    if (error.code === 'NETWORK_ERROR') {
                        await recoverPayment()
                        return
                    }
                    toast.custom(() => createElement(ErrorToast, {
                        message: error.message
                    }))
                    return
                }
                if (error instanceof Error) {
                    toast.custom(() => createElement(ErrorToast, {
                        message: error.message
                    }))
                }
            }
        } finally {
            setIsPaying(false)
        }
    }

    useEffect(() => {
        if (error) {
            if (error.status === 404 || error.status === 403) {
                router.replace('/')
                return
            }
            if (error.status === 401) {
                router.replace('/login')
                return
            }
        }
        if (data?.data.paymentStatus === 'paid') {
            clearPaymentKey()
            router.replace('/orders')
        }
    }, [data, error, router])

    return { isLoading, data, error, isPaying, pay, isError, refetch }
}
