import useCartMutation from "@/features/cart/hooks/use-cart-mutation"
import { Product, useMount } from "@repo/shared"

const ProductCard = (props: Product) => {

    const { mount } = useMount()
    const { id, images, price, name } = props

    const cartMutation = useCartMutation()

    const addToCart = () => {
        if (cartMutation.isPending) return
        cartMutation.mutate({ productId: id, quantity: 1 })
    }

    return (
        <div className="relative size-full bg-base-100 text-text-A rounded-[20px] shadow-sm shadow-black/10 overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]">
            {/* info + image */}
            <div className="p-1">
                <div className="w-full h-25 lg:h-45 p-2 bg-base-200 rounded-2xl">
                    <img className="size-full object-contain" src={`${process.env.NEXT_PUBLIC_BASE_PIC}${images[0]}`} alt="" />
                </div>
                <div className="w-full p-2">
                    {/* title */}
                    <h2 className="text-xs lg:text-[1rem] font-semibold line-clamp-2 h-8 lg:h-12">{name}</h2>
                    {/* price */}
                    {
                        <div className="flex items-center gap-3 mt-2 text-xs lg:text-[1rem]">
                            <span>${price.toLocaleString()}</span>
                        </div>
                    }
                    {/* rate */}
                    <div className="rating rating-xs my-2">
                        <div className="mask mask-star bg-orange-400" aria-label="1 star"></div>
                        <div className="mask mask-star bg-orange-400" aria-label="2 star"></div>
                        <div className="mask mask-star bg-orange-400" aria-label="3 star" ></div>
                        <div className="mask mask-star bg-orange-400" aria-label="4 star" aria-current="true" ></div>
                        <div className="mask mask-star bg-orange-400" aria-label="5 star"></div>
                    </div>
                </div>
            </div>
            {/* cart button */}
            <button disabled={!mount || cartMutation.isPending} onClick={addToCart} className="w-full text-xs lg:text-sm btn btn-block ring-0 border-0 outline-0
             bg-sky-900 text-white py-3 rounded-none disabled:bg-sky-900/50 disabled:text-white/50">
                {cartMutation.isPending ? <span className="loading loading-dots loading-sm">_</span> : 'Add To Cart'}
            </button>
        </div>
    )
}

export default ProductCard