import { useInfiniteQuery } from "@tanstack/react-query";
import { purchaseApi } from "../services/orders.services";
import { NormalizedError, OrdersResponse } from "@repo/shared";

export default function useOrders(params?: string) {
  return useInfiniteQuery<OrdersResponse | null, NormalizedError>({
    queryKey: ['orders' , params],
    queryFn: async ({ pageParam, signal }) => {
      return (await purchaseApi.getOrders(`cursor=${pageParam}&${params ? params : ''}`, signal)).data
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage?.data.nextCursor,
    retry: (failureCount, error) => {
      if (error.status && (error.status >= 400 && error.status < 500)) return false
      if (error.status && error.status >= 500) return failureCount < 3
      if (error.code === 'NETWORK_ERROR') return failureCount < 3
      return false
    },
  })
}
