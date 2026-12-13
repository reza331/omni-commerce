import { api } from "@/api/api"
import { CategoriesResponse, ProductsResponse } from "@repo/shared"

export const productsApi = {
    getAll: (queryParams?: string, signal?: AbortSignal) => {
        return api<ProductsResponse>(`/proxy/products${queryParams ? '?' : ''}${queryParams}`, { signal })
    },
    getOneByID: () => {

    }
}

export const categoriesApi = {
    getAll: (signal?: AbortSignal) => {
        return api<CategoriesResponse>('/proxy/categories', { signal })
    }
}