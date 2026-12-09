import { api } from "@/api/api"
import { ProductsResponse } from "@repo/shared"
export const productsApi = {
    getAll: (queryParams?: string , signal?:AbortSignal) => {
        return api<ProductsResponse>(`/proxy/products${queryParams ? '?' : ''}${queryParams}` , {signal})
    },
    getOneByID: () => {

    }
}