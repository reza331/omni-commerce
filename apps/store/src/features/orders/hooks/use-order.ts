import { useQuery } from "@tanstack/react-query";
import { purchaseApi } from "../services/orders.services";
import { NormalizedError, OrderResponse } from "@repo/shared";

export default function useOrder(orderID: string) {
    return useQuery<OrderResponse | null, NormalizedError>({
        queryKey: ['orders', orderID],
        queryFn: async ({ signal }) => {
            return (await purchaseApi.getOrderByID(orderID, signal)).data
        },
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 && error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
        enabled: !!orderID
    })
}
