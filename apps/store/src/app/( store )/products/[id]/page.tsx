import ProductData from "@/features/products/components/product-data"
import { Suspense } from "react"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <main className="pt-16">
            <Suspense>
                <Content params={params} />
            </Suspense>
        </main>
    )
}

async function Content({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    return (
        <ProductData id={id} />
    )
}