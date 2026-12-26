import { useQuery } from "@tanstack/react-query";
import { purchaseApi } from "../services/orders.services";
import { NormalizedError, OrderResponse } from "@repo/shared";

export default function useOrder(orderID: string) {
    return useQuery<OrderResponse | null, NormalizedError>({
        queryKey: ['orders', orderID],
        queryFn: async ({ signal }) => {
            return (await purchaseApi.getOrderByID(orderID, signal)).data
        },
        retry: 0
    })
}
