export interface Product {
    id: string
    tenantId: string
    vendorId: string
    sku: string
    name: string
    description: string
    price: number
    oldPrice: number
    categoryId: string
    brandId: string
    attributes: {
        color: string
        warranty: string
    }
    images: string[]
    active: boolean
    rating: number
    reviewCount: number
    version: number
    updatedAt: string
    available: number
    variants: unknown[]
}

export interface ProductResponse {
    data: Product
}

export interface ProductsResponse {
    data: {
        items: Product[]
        nextCursor: string
        total: number
    }
}


