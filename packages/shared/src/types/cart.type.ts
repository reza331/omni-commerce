import { components } from "./api";

export type CartItem = components['schemas']['CartItem']

export interface CartResponse {
    data: {
        id: string,
        tenantId: string,
        userId: string,
        items: CartItem[],
        couponCode: null,
        version: number,
        updatedAt: string
    }
}