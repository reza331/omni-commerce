'use client'
import useCategories from "@/features/products/hooks/use-categories"
import { CategoriesResponse } from "@repo/shared"
import { useSearchParams } from "next/navigation"
import { BiErrorCircle } from "react-icons/bi"
import { IoMdRefresh } from "react-icons/io"

export default function CategoryList({ serverData }: { serverData: CategoriesResponse | null }) {

    const searchParams = useSearchParams()
    const categoryId = searchParams.get('categoryId')
    const { data, isLoading, refetch, isError } = useCategories(serverData)
    const handleCategoryClick = (id: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('categoryId', id)
        if (id === categoryId) params.delete('categoryId')
        const query = params.toString()
        window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname)
    }
    return (
        <div>
            {isLoading && <div className="m-3 loading loading-spinner loading-xs"></div>}
            {isError && <div className="text-xs text-error flex items-center gap-1">
                <BiErrorCircle />
                Failure
                <button onClick={() => refetch()} className="block ms-4 mt-1 cursor-pointer">
                    <IoMdRefresh />
                </button>
            </div>}
            {data && data.data?.data.map(cat =>
                <li className="text-base-content/80" key={cat.id}><button className={`${categoryId === cat.id ? 'bg-sky-800 text-white' : ''}`} onClick={() => handleCategoryClick(cat.id)}>{cat.name}</button></li>
            )}
        </div>
    )
}
