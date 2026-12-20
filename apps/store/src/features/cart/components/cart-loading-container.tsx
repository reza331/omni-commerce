import CartItemSkeleton from "./cart-item-skeleton"
const cardArray = new Array(40).fill('')
export default function CartLoadingContainer() {
    return (
        <div className="flex flex-col gap-4">
            {cardArray.map((_, index) =>
                <CartItemSkeleton key={index} />
            )}
        </div>
    )
}
