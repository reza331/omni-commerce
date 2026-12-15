import { ProductResponse } from "@repo/shared";
import { useQuery } from "@tanstack/react-query";
import { productsApi } from "../services/product.service";

export default function useProduct(productID: string, serverData?: ProductResponse | null) {
    return useQuery<ProductResponse | null>({
        queryKey: ['products', productID],
        queryFn: async ({ signal }) => {
            return (await productsApi.getOneByID(productID, signal)).data
        },
        staleTime: 60 * 15 * 1000,
        initialData: serverData ? serverData : undefined,
        retry: 0
    })
}
