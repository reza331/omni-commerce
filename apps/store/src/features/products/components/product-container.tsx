'use client'
import { ProductResponse, useMount } from "@repo/shared"
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai"
import { BsFillPaletteFill } from "react-icons/bs"
import { FaCartPlus, FaShoppingCart } from "react-icons/fa"
import useProduct from "../hooks/use-product"
import useCart from "@/features/cart/hooks/use-cart"
import ProductLoadingSkeleton from "./product-loading-skeleton"
import ProductFailedSkeleton from "./product-fail-skeleton"
import useProductPageLogic from "../hooks/use-product-page-logic"
import useMe from "@/features/auth/hooks/use-me"
import { useLock } from "@/features/auth/stores/auth-store"
interface ProductProps {
    id: string
    serverData: ProductResponse | null
}
const rateStars = new Array(5).fill('')
export default function ProductContainer({ serverData, id }: ProductProps) {
    const { data: productData, isLoading: productLoading, isError: productIsError, refetch: productRefetch, error: productError } = useProduct(id, serverData)
    const { data: cartData, isLoading: cartLoading, isFetching: cartFetching, isError: cartError } = useCart()
    const { isSuccess } = useMe()
    const alreadyInCart = cartData?.data?.items.find(c => c.productId === id)?.quantity ?? 0
    const { addToCart, cartMutation, decrease, increase, counter, maxAddable } = useProductPageLogic(id, productData, alreadyInCart)
    const { mount } = useMount()
    const lock = useLock()
    return (
        <>
            {productLoading && <ProductLoadingSkeleton />}
            {productIsError && !productData && <ProductFailedSkeleton error={productError} refetch={productRefetch} />}
            <div className='p-5 container mx-auto'>
                {
                    productData &&
                    <div className='bg-base-100 rounded-2xl flex flex-col md:flex-row relative shadow-lg'>
                        <div className='w-full md:w-[46%] lg:w-[35%] xl:w-[30%] aspect-square'>
                            <img src={`${process.env.NEXT_PUBLIC_BASE_PIC}${productData.data.images[0]}`} alt="" />
                        </div>
                        <div className="px-5 pt-3 pb-7 flex flex-col gap-2 w-full md:w-[54%] lg:w-[65%] xl:w-[70%]">
                            <h2 className="text-lg font-semibold line-clamp-1">{productData.data.name}</h2>
                            {/* rate */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                                <div className="rating rating-xs my-2">
                                    {rateStars.map((_, index) =>
                                        <div key={index} className="mask mask-star  bg-orange-400" aria-current={Math.floor(productData.data.rating) === index + 1} aria-label={`${index + 1} star`}></div>
                                    )}
                                </div>
                                <div className="text-xs text-base-content/50">( {productData.data.reviewCount} Reviews ) | Availalbe in stock : {productData.data.available}</div>
                            </div>
                            {/*  */}
                            <div className="text-2xl">${productData.data.price.toLocaleString()}</div>
                            <p className="text-sm text-base-content/70 line-clamp-3 h-15">{productData.data.description}</p>
                            <div className="flex items-center gap-2 text-sm font-semibold"><BsFillPaletteFill /> Color <div className="size-5 mt-0.5 rounded-full" style={{ background: productData.data.attributes.color }}></div></div>
                            {/* counter */}
                            <div className="flex flex-col md:flex-row md:items-center mt-5 gap-3">
                                <div className="w-fit bg-base-300 rounded-full p-1 flex items-center justify-center gap-1 select-none">
                                    <button
                                        onClick={decrease}
                                        disabled={lock || !mount || cartLoading || cartFetching || !productData || counter <= 1}
                                        className="btn btn-circle btn-sm bg-base-100 disabled:bg-base-100/50">
                                        <AiOutlineMinus />
                                    </button>
                                    <div className="w-10 text-center text-sm">{productData.data.available <= alreadyInCart ? <span className="text-base-content/30">---</span> : counter}</div>
                                    <button
                                        onClick={increase}
                                        disabled={lock || !mount || cartLoading || cartFetching || !productData || counter >= maxAddable}
                                        className="btn btn-circle btn-sm bg-base-100 disabled:bg-base-100/50">
                                        <AiOutlinePlus />
                                    </button>
                                </div>
                                <button
                                    disabled={lock || cartFetching || !mount || cartLoading || productData.data.available <= alreadyInCart || cartMutation.isPending}
                                    onClick={addToCart}
                                    className={`w-fit cursor-pointer flex gap-2 px-5 py-2.5 ${isSuccess && cartError ? 'bg-rose-800 text-white/50' : 'bg-sky-800 text-white'} disabled:bg-sky-800/50 disabled:text-white/50 text-xs rounded-full`}>
                                    {cartMutation.isPending || cartLoading ? (
                                        <div className="loading loading-dots loading-xs"></div>
                                    ) : (
                                        <>
                                            <FaCartPlus className="text-base" />
                                            <span>Add to Cart</span>
                                        </>
                                    )}
                                </button>
                            </div>
                            {productData.data.available <= alreadyInCart && <div className="text-xs text-base-content/30">Maximum quantity is already in cart!</div>}
                            {(isSuccess && cartError) && <div className="text-xs text-rose-600">Failed to get user's cart! , try refreshing.</div>}
                        </div>
                        <div className="absolute top-3 right-3 select-none">
                            {cartLoading ? (
                                <div className="loading loading-dots loading-xs"></div>
                            ) : (
                                <div className="bg-base-200 rounded-full p-3 text-xs flex items-center gap-2"><FaShoppingCart className="size-3.5" />In cart : <span className="text-base-content/70">{alreadyInCart}</span></div>
                            )}
                        </div>
                    </div>
                }
            </div >
        </>
    )
}
