import { NormalizedError, ProductResponse } from "@repo/shared";
import { useQuery } from "@tanstack/react-query";
import { productsApi } from "../services/product.service";

export default function useProduct(productID: string, serverData?: ProductResponse | null) {
    return useQuery<ProductResponse | null, NormalizedError>({
        queryKey: ['products', productID],
        queryFn: async ({ signal }) => {
            return (await productsApi.getOneByID(productID, signal)).data
        },
        staleTime: 60 * 15 * 1000,
        initialData: serverData ? serverData : undefined,
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 || error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
    })
}
