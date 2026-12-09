import { ProductsResponse } from "@repo/shared";
import { useInfiniteQuery } from "@tanstack/react-query";
import { productsApi } from "../services/product.service";

export default function useProducts(params?: string, serverData?: ProductsResponse | null) {
    return useInfiniteQuery<ProductsResponse | null>({
        queryKey: ['products', params],
        queryFn: async ({ pageParam }) => {
            return (await productsApi.getAll(`cursor=${pageParam}&${params ? params : ''}`)).data
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage?.data.nextCursor,
        staleTime: 60 * 1000,
        initialData: serverData ? { pages: [serverData], pageParams: [0] } : undefined
    })
}
