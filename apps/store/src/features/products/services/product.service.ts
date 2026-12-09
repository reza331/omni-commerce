import { api } from "@/api/api"
import { ProductsResponse } from "@repo/shared"
export const productsApi = {
    getAll: (queryParams?: string) => {
        return api<ProductsResponse>(`/proxy/products${queryParams ? '?' : ''}${queryParams}`)
    },
    getOneByID: () => {

    }
}