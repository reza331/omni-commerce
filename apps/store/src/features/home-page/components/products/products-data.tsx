import { Suspense } from "react";
import { productsApi } from "../../../products/services/product.service";
import { ProductsResponse } from "@repo/shared";
import ProductsContainer from "./products-container";
import LoadingProductsSkeletons from "../loading/loading-products-skeletons";

export default function ProductsData({ q, categoryId }: { q?: string, categoryId?: string }) {
    return (
        <Suspense fallback={<LoadingProductsSkeletons />}>
            <ProductsContent q={q} categoryId={categoryId} />
        </Suspense>
    )
}

async function ProductsContent({ q, categoryId }: { q?: string, categoryId?: string }) {
    let data: ProductsResponse | null
    const initialParams = `limit=60${q ? `&q=${q}` : ''}${categoryId ? `&categoryId=${categoryId}` : ''}`    
    try {
        data = (await productsApi.getAll(initialParams)).data
    } catch {
        data = null
    }
    return (
        <ProductsContainer initialParams={initialParams} data={data} />
    )
}
