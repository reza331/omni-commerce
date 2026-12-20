import { ProductResponse } from '@repo/shared'
import { Suspense } from 'react'
import { productsApi } from '../services/product.service'
import ProductContainer from './product-container'
import ProductLoadingSkeleton from './product-loading-skeleton'

export default function ProductData({ id }: { id: string }) {
    return (
        <Suspense fallback={<ProductLoadingSkeleton />}>
            <Content id={id} />
        </Suspense>
    )
}

async function Content({ id }: { id: string }) {
    let data: ProductResponse | null
    try {
        data = (await productsApi.getOneByID(id)).data
    } catch (err) {
        data = null
    }
    return (
        <ProductContainer id={id} serverData={data} />
    )
}