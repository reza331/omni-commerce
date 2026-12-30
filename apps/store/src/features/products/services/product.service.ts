import { api } from "@/shared/libs/api/api"
import { CategoriesResponse, ProductResponse, ProductsResponse } from "@repo/shared"

export const productsApi = {
    getAll: (queryParams?: string, signal?: AbortSignal) => {
        return api<ProductsResponse>(`/proxy/products${queryParams ? '?' : ''}${queryParams}`, { signal })
    },
    getOneByID: (productID: string, signal?: AbortSignal) => {
        return api<ProductResponse>(`/proxy/products/${productID}`, { signal })
    }
}

export const categoriesApi = {
    getAll: (signal?: AbortSignal) => {
        return api<CategoriesResponse>('/proxy/categories', { signal })
    }
}