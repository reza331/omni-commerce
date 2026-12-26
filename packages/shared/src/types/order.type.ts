import { components } from "./api"

export interface CheckoutQuoteResponse {
    data: CheckoutQuote
}

export interface CheckoutQuote {
    lines: QuoteLine[]
    fulfillmentGroups: FulfillmentGroup[]
    subtotal: number
    discount: number
    shipping: number
    total: number
    currency: string
}

export interface QuoteLine {
    productId: string
    sku: string
    vendorId: string
    quantity: number
    unitPrice: number
    subtotal: number
    warehouseId: string
}

export interface FulfillmentGroup {
    vendorId: string
    items: QuoteLine[]
    subtotal: number
}


// ////////////////////

export interface OrderItem {
    productId: string;
    sku: string;
    vendorId: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
    warehouseId: string;
}

export interface OrderAllocation {
    inventoryId: string;
    productId: string;
    warehouseId: string;
    quantity: number;
}

export interface Order {
    id: string;
    tenantId: string;
    userId: string;
    status: OrderStatus;
    paymentStatus: string;
    shippingStatus: string;
    items: OrderItem[];
    allocations: OrderAllocation[];
    fulfillmentGroups: FulfillmentGroup[];
    total: number;
    discount: number;
    shipping: number;
    subtotal: number;
    addressId: string | null;
    version: number;
    createdAt: string;
    updatedAt: string;
}

export interface OrderResponse {
    data: Order;
}

export interface OrdersResponse {
    data: {
        items: Order[],
        nextCursor: number,
        total: number
    }
}

export type PaymentCheckoutPayLoad = components['schemas']['PaymentCheckout']

export type OrderStatus = components['schemas']['OrderStatus']['status']

export interface Payment {
    id: string,
    tenantId: string,
    orderId: string,
    userId: string,
    amount: number,
    method: string,
    status: string,
    createdAt: string
}

export interface PaymentByOrderResponse {
    data: Payment[]
}