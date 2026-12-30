import { api } from "@/shared/libs/api/api"
import { CheckoutQuoteResponse, OrderResponse, OrdersResponse, PaymentByOrderResponse, PaymentCheckoutPayLoad } from "@repo/shared"

export const purchaseDraftKey = 'purchase-draft'

export const purchaseApi = {
    getOrders: (queryParams: string, signal?: AbortSignal) => {
        return api<OrdersResponse>(`/proxy/orders?${queryParams}`, { signal })
    },
    createQuote: () => {
        return api<CheckoutQuoteResponse>('/proxy/checkout/quote', {
            method: 'POST',
            body: JSON.stringify({})
        })
    },
    createOrder: (idempotencyKey: string) => {
        return api<OrderResponse>('/proxy/orders', {
            method: 'POST',
            body: JSON.stringify({}),
            headers: {
                'Idempotency-Key': `${idempotencyKey}`
            }
        })
    },
    getOrderByID: (orderID: string, signal?: AbortSignal) => {
        return api<OrderResponse>(`/proxy/orders/${orderID}`, { signal })
    },
    paymentCheckout: (paymentCheckoutPayLoad: PaymentCheckoutPayLoad, idempotencyKey: string) => {
        return api('/proxy/payments/checkout', {
            method: 'POST',
            body: JSON.stringify(paymentCheckoutPayLoad),
            headers: {
                'Idempotency-Key': `${idempotencyKey}`
            }
        })
    },
    getPaymentsByOrder: (orderID: string) => {
        return api<PaymentByOrderResponse>(`/proxy/payments/by-order/${orderID}`)
    }
}


