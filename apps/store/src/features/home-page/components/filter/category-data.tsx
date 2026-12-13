import { Suspense } from "react"
import CategoryList from "./category-list"
import { CategoriesResponse } from "@repo/shared"
import { categoriesApi } from "@/features/products/services/product.service"

export default function CategoryData() {
    return (
        <Suspense fallback={<div className="m-3 loading loading-spinner loading-xs"></div>}>
            <Content />
        </Suspense>
    )
}

async function Content() {
    let data: CategoriesResponse | null
    try {
        data = (await categoriesApi.getAll()).data
    } catch {
        data = null
    }
    return (
        <CategoryList serverData={data} />
    )
}