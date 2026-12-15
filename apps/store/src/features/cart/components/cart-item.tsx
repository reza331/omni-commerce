import useProduct from "@/features/products/hooks/use-product";
import { CartItem } from "@repo/shared";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { FaTrashAlt } from "react-icons/fa";
import useCartItemLogic from "../hooks/use-cart-item-logic";

export default function CartItemCard({ cartItem }: { cartItem: CartItem }) {
    const { data, isLoading } = useProduct(cartItem.productId)
    const { deleteHandler, deleteLoading, increaseItem, decreaseItem } = useCartItemLogic(cartItem)
    return (
        <>
            {
                (isLoading) &&
                <div className="flex items-center bg-base-100 p-5 rounded-2xl justify-between">
                    {/* product info */}
                    <div className="flex items-center">
                        <div className="size-16 skeleton">
                        </div>
                        <div className="ms-4 flex flex-col gap-1">
                            <div className="text-sm font-semibold skeleton w-fit"><span className="invisible">texttexttexttexttexttexttext</span></div>
                            <div className="text-sm text-base-content/70 font-semibold skeleton w-fit"><span className="invisible">200,000</span></div>
                            <div className="text-xs text-base-content/40 skeleton w-fit"><span className="invisible">In stock : 100</span></div>
                        </div>
                    </div>
                </div>
            }
            {
                (data && !isLoading) &&
                <div className="flex items-center bg-base-100 p-5 rounded-2xl justify-between">
                    {/* start */}
                    <div className="flex items-center">
                        <div className="size-16">
                            <img className="size-full object-contain" src={`${process.env.NEXT_PUBLIC_BASE_PIC}${data.data.images[0]}`} alt={`image_${data.data.id}`} />
                        </div>
                        <div className="ms-4 flex flex-col gap-1">
                            <div className="text-sm font-semibold">{data.data.name}</div>
                            <div className="text-sm text-base-content/70 font-semibold">$ {data.data.price.toLocaleString()}</div>
                            <div className="text-xs text-base-content/40">In stock : {data.data.available}</div>
                        </div>
                    </div>
                    {/* end */}
                    <div className="flex items-center gap-3">
                        {/* counter */}
                        <div className="bg-base-300 rounded-full p-1 flex items-center justify-center gap-3 select-none">
                            <button onClick={decreaseItem} disabled={cartItem.quantity === 1} className="btn btn-circle btn-sm"><AiOutlineMinus /></button>
                            <div className="w-10 text-center">{cartItem.quantity}</div>
                            <button onClick={increaseItem} disabled={cartItem.quantity === data.data.available} className="btn btn-circle btn-sm"><AiOutlinePlus /></button>
                        </div>
                        {/* delete btn */}
                        <button disabled={deleteLoading} onClick={deleteHandler} className="btn bg-rose-800 rounded-2xl text-white disabled:bg-rose-800/50 disabled:text-white/50 btn-sm btn-circle ring-0 border-0 outline-0">
                            {deleteLoading ? <span className="loading loading-dots loading-xs" /> : <FaTrashAlt />}
                        </button>
                    </div>
                </div>
            }
        </>
    )
}
