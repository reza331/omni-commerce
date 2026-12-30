import { NormalizedError, ProductsResponse } from "@repo/shared";
import { useInfiniteQuery } from "@tanstack/react-query";
import { productsApi } from "../services/product.service";
import { areParamsEqual } from "@/shared/utils/utils";

export default function useProducts(serverParams?: string, params?: string, serverData?: ProductsResponse | null) {

    const hasInitialParams = areParamsEqual(serverParams, params)

    return useInfiniteQuery<ProductsResponse | null, NormalizedError>({
        queryKey: ['products', params],
        queryFn: async ({ pageParam, signal }) => {
            return (await productsApi.getAll(`cursor=${pageParam}&${params ? params : ''}`, signal)).data
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage?.data.nextCursor,
        staleTime: 60 * 15 * 1000,
        initialData: (hasInitialParams && serverData) ? { pages: [serverData], pageParams: [0] } : undefined,
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 && error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
    })
}
