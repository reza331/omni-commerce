import useProduct from "@/features/products/hooks/use-product";
import { CartItem } from "@repo/shared";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { FaTrashAlt } from "react-icons/fa";
import useCartItemLogic from "../hooks/use-cart-item-logic";
import { useIsMutating, useQueryClient } from "@tanstack/react-query";
import CartDirectUpdateForm from "./cart-direct-update-form";
import Link from "next/link";
import CartItemSkeleton from "./cart-item-skeleton";
import { useLock } from "@/features/auth/stores/auth-store";

export default function CartItemCard({ cartItem }: { cartItem: CartItem }) {
    const qc = useQueryClient()
    const { data, isLoading } = useProduct(cartItem.productId)
    const { deleteHandler, deleteLoading, increaseItem, decreaseItem, isPending, directChange } = useCartItemLogic(cartItem, data)
    const isMutating = useIsMutating({ mutationKey: ['cart', 'update'] })
    const lock = useLock()
    return (
        <>
            {
                (isLoading) &&
                <CartItemSkeleton />
            }
            {
                (data && !isLoading) &&
                <div className="flex gap-5 md:items-center bg-base-100 p-5 rounded-2xl justify-between md:flex-row flex-col">
                    {/* start */}
                    <div className="flex items-center">
                        <div className="size-16">
                            <img className="size-full object-contain" src={`${process.env.NEXT_PUBLIC_BASE_PIC}${data.data.images[0]}`} alt={`image_${data.data.id}`} />
                        </div>
                        <div className="ms-4 flex flex-col gap-1">
                            <Link href={`/products/${data.data.id}`} className="text-sm font-semibold">{data.data.name}</Link>
                            <div className="text-sm text-base-content/70 font-semibold">$ {data.data.price.toLocaleString()}</div>
                            <div className="text-xs text-base-content/40">In stock : {data.data.available}</div>
                        </div>
                    </div>
                    {/* end */}
                    <div className="flex items-center gap-3">
                        {/* sync message */}
                        {isPending && !deleteLoading &&
                            <div className="flex items-center gap-1 text-base-content/70">
                                <div className="loading loading-spinner loading-xs"></div>
                                <div className="text-xs">updating ...</div>
                            </div>
                        }
                        {/* counter */}
                        <div className="bg-base-300 rounded-full p-1 flex items-center justify-center gap-1 select-none">
                            <button
                                onClick={decreaseItem}
                                disabled={lock || cartItem.quantity <= 1 || isPending || !!isMutating || !!qc.isFetching({ queryKey: ['cart'] })}
                                className="btn btn-circle btn-sm bg-base-100 disabled:bg-base-100/50"><AiOutlineMinus /></button>
                            <div className="w-10 text-center text-sm">{cartItem.quantity}</div>
                            <button
                                onClick={increaseItem}
                                disabled={lock || cartItem.quantity >= data.data.available || isPending || !!isMutating || !!qc.isFetching({ queryKey: ['cart'] })}
                                className="btn btn-circle btn-sm bg-base-100 disabled:bg-base-100/50"><AiOutlinePlus /></button>
                            <CartDirectUpdateForm directChange={directChange} data={data} cartItem={cartItem} />
                        </div>
                        {/* delete btn */}
                        <button disabled={lock || deleteLoading} onClick={deleteHandler} className="btn bg-rose-800 rounded-2xl text-white disabled:bg-rose-800/50 disabled:text-white/50 btn-sm btn-circle ring-0 border-0 outline-0">
                            {deleteLoading ? <span className="loading loading-dots loading-xs" /> : <FaTrashAlt />}
                        </button>
                    </div>
                </div>
            }
        </>
    )
}
