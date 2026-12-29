import { useSearchParams } from "next/navigation"

export const PRODUCT_SORT_OPTIONS = [
    { label: 'Newest', value: 'newest' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Top Rated', value: 'rating' },
] as const

export default function SortingList() {

    const searchParams = useSearchParams()
    const sort = searchParams.get('sort')

    const handleCategoryClick = (value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('sort', value)
        if (value === sort) params.delete('sort')
        const query = params.toString()
        window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname)
    }

    return (
        <>
            {PRODUCT_SORT_OPTIONS.map(o =>
                <li className="text-base-content/80" key={o.value}><button className={`${sort === o.value ? 'bg-sky-800 text-white' : ''}`} onClick={() => handleCategoryClick(o.value)}>{o.label}</button></li>
            )}
        </>
    )
}
