import { CheckoutQuoteResponse } from "@repo/shared"
import { RefObject } from "react"
import { FaShoppingCart } from "react-icons/fa"
import QuoteLineItem from "./quote-line-item"
import { MdLocalShipping } from "react-icons/md"
import { AiFillDollarCircle } from "react-icons/ai"
import { useCartQuote } from "../stores/quote-store"
import { useRouter } from "next/navigation"

export default function CartCheckoutQuote({ modalRef }: {
    modalRef: RefObject<HTMLDialogElement | null>
}) {
    const quote = useCartQuote()
    const router = useRouter()
    return (
        <dialog ref={modalRef} id="quote_modal" className="modal">
            <div className="modal-box rounded-2xl">
                <h2 className="font-bold flex items-center gap-2"><FaShoppingCart className="size-5" /> Your purchase</h2>
                <div className="divider my-2" />
                <div className="overflow-y-auto h-42">
                    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                        <table className="table">
                            {/* head */}
                            <thead>
                                <tr className="text-xs text-base-content">
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {quote?.data.lines.map(l => <QuoteLineItem key={l.productId} {...l} />)}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="flex items-center justify-between text-xs px-3 mt-2 text-base-content/50">
                    <span className="flex items-center gap-2">Total</span>
                    <span>${quote?.data.subtotal?.toLocaleString()}</span>
                </div>
                <div className="divider my-2" />
                <div className="flex items-center justify-between text-xs px-3">
                    <span className="flex items-center gap-2"><MdLocalShipping className="size-5" /> Shipping price</span>
                    <span>${quote?.data.shipping?.toLocaleString()}</span>
                </div>
                <div className="divider my-2" />
                <div className="flex items-center justify-between text-xs px-3 mb-4">
                    <span className="flex items-center gap-2"><AiFillDollarCircle className="size-5" />Total price</span>
                    <span>${quote?.data.total?.toLocaleString()}</span>
                </div>
                <button onClick={() => {
                    router.push('/checkout')
                    modalRef.current?.close()
                }}
                    className="btn bg-sky-800 text-white rounded-2xl btn-block">Continue purchasing</button>
                <button onClick={() => modalRef.current?.close()} className="btn mt-2 bg-rose-800 text-white rounded-2xl btn-block">Cancel</button>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    )
}
