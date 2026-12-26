'use client'
import { AiFillDollarCircle } from "react-icons/ai"
import { HiShoppingCart } from "react-icons/hi"
import { IoWallet } from "react-icons/io5"
import { MdLocalShipping } from "react-icons/md"
import usePaymentLogic from "../hooks/use-payment-logic"

export default function Payment() {

  const { isLoading, data, isPaying, pay } = usePaymentLogic()

  return (
    <>
      {
        isLoading &&
        <div className="h-[calc(100vh-64px)] flex items-center justify-center cursor-default">
          <div className="w-80 p-5 rounded-2xl bg-base-100">
            <div className="skeleton w-fit"><span className="invisible flex items-center gap-2 font-semibold"><IoWallet className="size-5" />Payment</span></div>
            <div className="divider"></div>
            <div className="skeleton">
              <div className="invisible flex items-center justify-between text-xs text-base-content/60">
                <div className="gap-2 flex items-center"><HiShoppingCart className="size-4" />Products</div>
              </div>
              <div className="invisible flex items-center justify-between text-xs mt-3 text-base-content/60">
                <div className="gap-2 flex items-center"><MdLocalShipping className="size-4" />Shipping</div>
              </div>
              <div className="invisible flex items-center justify-between text-xs mt-3">
                <div className="gap-2 flex items-center"><AiFillDollarCircle className="size-4" />Total</div>
              </div>
            </div>
            <div className="divider"></div>
            <div className="btn btn-block rounded-2xl ring-0 border-0 skeleton cursor-default"></div>
          </div>
        </div>
      }

      {data && <div className="h-[calc(100vh-64px)] flex items-center justify-center cursor-default">
        <div className="w-80 p-5 rounded-2xl bg-base-100">
          <h2 className="flex items-center gap-2 font-semibold"><IoWallet className="size-5" />Payment</h2>
          <div className="divider"></div>
          <div className="flex items-center justify-between text-xs text-base-content/60">
            <div className="gap-2 flex items-center"><HiShoppingCart className="size-4" />Products</div>
            <div>${data?.data.subtotal.toLocaleString()}</div>
          </div>
          <div className="flex items-center justify-between text-xs mt-3 text-base-content/60">
            <div className="gap-2 flex items-center"><MdLocalShipping className="size-4" />Shipping</div>
            <div>${data?.data.shipping.toLocaleString()}</div>
          </div>
          <div className="flex items-center justify-between text-xs mt-3">
            <div className="gap-2 flex items-center"><AiFillDollarCircle className="size-4" />Total</div>
            <div>${data?.data.total.toLocaleString()}</div>
          </div>
          <div className="divider"></div>
          <button
            disabled={isPaying}
            onClick={pay}
            className="btn btn-block rounded-2xl bg-teal-600 text-white disabled:bg-teal-600/50 disabled:text-white/50">
            {isPaying ? <span className="loading loading-dots loading-xs"></span> : 'Pay'}
          </button>
        </div>
      </div>}
    </>
  )
}
