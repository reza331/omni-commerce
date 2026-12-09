import { Suspense } from "react";
import { productsApi } from "../../../products/services/product.service";
import { ProductsResponse } from "@repo/shared";
import ProductsContainer from "./products-container";
import LoadingProductsSkeletons from "../loading/loading-products-skeletons";

export default function ProductsData() {
    return (
        <Suspense fallback={<LoadingProductsSkeletons />}>
            <ProductsContent />
        </Suspense>
    )
}

async function ProductsContent() {
    let data: ProductsResponse | null
    const initialParams = 'limit=100'
    try {
        data = (await productsApi.getAll(initialParams)).data
    } catch {
        data = null
    }
    return (
        <ProductsContainer initialParams={initialParams} data={data} />
    )
}
