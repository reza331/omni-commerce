'use client'
import QuoteLineItem from '@/features/cart/components/quote-line-item'
import { AiFillDollarCircle } from 'react-icons/ai'
import { FaShoppingCart } from 'react-icons/fa'
import { MdError, MdLocalShipping } from 'react-icons/md'
import useOrderLogic from '../hooks/use-order-logic'
import { RiLoader2Line } from 'react-icons/ri'
import { useLock } from '@/features/auth/stores/auth-store'
import { useIsMutating } from '@tanstack/react-query'
import QuoteSkeleton from './quote-skeleton'
import { IoMdRefresh } from 'react-icons/io'
import QuoteError from './quote-error'

export default function Quote() {
    const { emptyCartError, createQuote, cartLoading, createHandler, orderLoading, quote, quoteLoading, cartFetching, quoteError } = useOrderLogic()
    const isMutatingCart = useIsMutating({ mutationKey: ['cart'] })
    const lock = useLock()
    return (
        <div className='p-5'>
            {
                (quoteLoading || cartLoading) && <QuoteSkeleton />}
            {
                quote &&
                <div className="rounded-2xl bg-base-100 p-5 h-[calc(100dvh-150px)]">
                    <div className="flex justify-between items-center">
                        <h2 className="font-bold flex items-center gap-2"><FaShoppingCart className="size-5" /> Your purchase</h2>
                        <button
                            disabled={lock || !!isMutatingCart || !quote || cartFetching || orderLoading || quoteLoading || cartLoading}
                            onClick={createHandler}
                            className="btn btn-sm lg:btn-md bg-sky-800 text-white rounded-xl disabled:bg-sky-800/50 disabled:text-white/50">
                            {orderLoading ? <span className='loading loading-dots loading-xs'></span> : 'Create Order'}
                        </button>
                    </div>
                    <div className="divider my-2" />
                    <div className="overflow-y-auto h-[60%]">
                        <div className="overflow-x-auto rounded-box border border-base-content/5">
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
                    <div className="flex items-center justify-between text-xs px-3 mt-4 text-base-content/50">
                        <span className="flex items-center gap-2">Total</span>
                        <span>${quote?.data.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="divider my-2" />
                    <div className="flex items-center justify-between text-xs px-3">
                        <span className="flex items-center gap-2"><MdLocalShipping className="size-5" /> Shipping price</span>
                        <span>${quote?.data.shipping.toLocaleString()}</span>
                    </div>
                    <div className="divider my-2" />
                    <div className="flex items-center justify-between text-xs px-3 mb-4">
                        <span className="flex items-center gap-2"><AiFillDollarCircle className="size-5" />Total price</span>
                        <span>${quote?.data.total.toLocaleString()}</span>
                    </div>
                </div>
            }
            {
                (quoteError && !emptyCartError) && <QuoteError retry={createQuote} />
            }
            {
                orderLoading &&
                <div className='w-dvw h-dvh fixed top-0 left-0 bg-black/70 z-101 flex items-center justify-center'>
                    <div className='flex gap-2 items-center text-white'>
                        <RiLoader2Line className='size-6' />
                        Processing ...
                    </div>
                </div>
            }
        </div>
    )
}
