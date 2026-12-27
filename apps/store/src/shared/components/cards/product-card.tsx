import useMe from "@/features/auth/hooks/use-me"
import { useLock } from "@/features/auth/stores/auth-store"
import useCart from "@/features/cart/hooks/use-cart"
import useCartMutation from "@/features/cart/hooks/use-cart-mutation"
import { Product, useMount } from "@repo/shared"
import Link from "next/link"
import { useRouter } from "next/navigation"

const rateStars = new Array(5).fill('')
const ProductCard = (props: Product) => {
    const { mount } = useMount()
    const { isLoading: cartLoading, isError } = useCart()
    const { id, images, price, name, rating } = props
    const { data, isLoading, isSuccess } = useMe()
    const router = useRouter()
    const cartMutation = useCartMutation()
    const lock = useLock()
    const addToCart = () => {
        if (isLoading) return
        if (!data?.data) {
            router.replace('/login')
            return
        }
        if (cartLoading || isError) return
        if (cartMutation.isPending) return
        cartMutation.mutate({ productId: id, quantity: 1 })
    }
    return (
        <Link href={`/products/${id}`} className="relative block size-full bg-base-100 text-text-A rounded-[20px] shadow-sm shadow-black/10 overflow-hidden cursor-pointer transition-transform hover:scale-[1.02]">
            {/* info + image */}
            <div className="p-1">
                <div className="w-full h-25 lg:h-45 p-2 bg-base-200 rounded-2xl">
                    <img loading="lazy" className="size-full object-contain" src={`${process.env.NEXT_PUBLIC_BASE_PIC}${images[0]}`} alt="" />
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
                        {rateStars.map((_, index) =>
                            <div key={index} className="mask mask-star  bg-orange-400" aria-current={Math.floor(rating) === index + 1} aria-label={`${index + 1} star`}></div>
                        )}
                    </div>
                </div>
            </div>
            {/* cart button */}
            <div onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
            }}>
                <button disabled={lock || !mount || cartLoading || cartMutation.isPending} onClick={() => addToCart()} className={`w-full text-xs lg:text-sm btn btn-block ring-0 border-0 outline-0
           ${(isError && isSuccess) ? `bg-rose-800 text-white/50` : `bg-sky-900 text-white`}   py-3 rounded-none disabled:bg-sky-900/50 disabled:text-white/50`}>
                    {cartMutation.isPending || cartLoading ? <span className="loading loading-dots loading-sm">_</span> : <span className={`${isError && isSuccess ? 'hidden' : ''}`}>Add To Cart</span>}
                    {(isError && isSuccess) && <span className="text-sm">Failed get user's cart!</span>}
                </button>
            </div>
        </Link>
    )
}
export default ProductCard