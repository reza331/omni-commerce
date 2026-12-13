import ProductCardSkeleton from '@/shared/components/cards/product-card-skeleton'

const cardsArray = new Array(60).fill('')

export default function LoadingProductsSkeletons() {
    return (
        <div className="container mx-auto px-5 h-[calc(100dvh-112px)] overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 mt-5">
                {cardsArray.map((_, index) =>
                    <ProductCardSkeleton key={index} />
                )}
            </div>
        </div>
    )
}
