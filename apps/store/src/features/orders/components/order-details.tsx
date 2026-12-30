import QuoteLineItem from "@/features/cart/components/quote-line-item";
import { capitalize, formatDate } from "@/shared/utils/utils";
import { Order } from "@repo/shared";
import { useRouter } from "next/navigation";
import { RefObject } from "react";
import { AiFillDollarCircle } from "react-icons/ai";
import { FaClipboardList } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";

const statusClass = {
    pending: 'text-warning',
    processing: 'text-violet-500',
    shipped: 'text-info',
    delivered: 'text-success',
    returned: 'text-error',
    cancelled: 'text-error',
}

export default function OrderDetails({ modalRef, selectedOrder }: {
    selectedOrder: Order | null
    modalRef: RefObject<HTMLDialogElement | null>
}) {

    const router = useRouter()

    return (
        <dialog ref={modalRef} className="modal">
            <div className="modal-box rounded-2xl">
                <div className="flex items-center justify-between">
                    <h2 className="font-bold flex items-center gap-2"><FaClipboardList className="size-5" />Order Details</h2>
                    <div className="h-12">
                        <img className="h-full object-contain" src={`${selectedOrder?.paymentStatus === 'paid' ? '/paid-alt.svg' : '/unpaid.svg'}`} alt="" />
                    </div>
                </div>
                <div className="divider my-2" />
                <div className="text-xs flex items-center justify-between px-3">
                    <div>Order's Date</div>
                    <div className="text-base-content/70">{selectedOrder && formatDate(selectedOrder.createdAt)}</div>
                </div>
                <div className="text-xs flex items-center justify-between px-3 mt-3">
                    <div>Status</div>
                    <div className={`border-2 select-none px-4 py-2 rounded-2xl ${selectedOrder && statusClass[selectedOrder.status]} font-semibold`}>{capitalize(selectedOrder?.status ?? '')}</div>
                </div>
                <div className="divider my-2" />
                <div className="overflow-y-auto h-42">
                    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                        {(selectedOrder?.items && selectedOrder.items.length !== 0) &&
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
                                    {selectedOrder?.items.map(i => <QuoteLineItem key={i.productId} {...i} />)}
                                </tbody>
                            </table>}

                    </div>
                </div>
                <div className="flex items-center justify-between text-xs px-3 mt-2 text-base-content/50">
                    <span className="flex items-center gap-2">Total</span>
                    <span>${selectedOrder?.subtotal?.toLocaleString()}</span>
                </div>
                <div className="divider my-2" />
                <div className="flex items-center justify-between text-xs px-3">
                    <span className="flex items-center gap-2"><MdLocalShipping className="size-5" /> Shipping price</span>
                    <span>${selectedOrder?.shipping?.toLocaleString()}</span>
                </div>
                <div className="divider my-2" />
                <div className="flex items-center justify-between text-xs px-3 mb-4">
                    <span className="flex items-center gap-2"><AiFillDollarCircle className="size-5" />Total price</span>
                    <span>${selectedOrder?.total?.toLocaleString()}</span>
                </div>
                {(selectedOrder && selectedOrder.paymentStatus !== 'paid') &&
                    <button
                        onClick={() => {
                            modalRef.current?.close()
                            router.push(`/checkout/${selectedOrder.id}/payment`)
                        }}
                        className="btn btn-sm py-2 rounded-xl btn-block text-white bg-teal-600" >
                        Pay this order
                    </button>
                }
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog >
    )
}
