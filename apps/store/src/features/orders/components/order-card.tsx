import { formatDate } from '@/shared/utils/utils'
import { Order } from '@repo/shared'
import { Dispatch, RefObject, SetStateAction } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { FaClipboardList, FaShippingFast } from 'react-icons/fa'
import { FiLoader } from 'react-icons/fi'
import { GiShoppingBag } from 'react-icons/gi'
import { MdOutlineInventory, MdOutlinePendingActions } from 'react-icons/md'


export default function OrderCard({ order, index, modalRef, setSelectedOrder }: {
  setSelectedOrder: Dispatch<SetStateAction<Order | null>>,
  order: Order,
  index: number,
  modalRef: RefObject<HTMLDialogElement | null>
}) {
  return (
    <div className='bg-base-100 card shadow-sm p-2 rounded-2xl cursor-default text-base-content/80'>
      <div className='flex items-center justify-between p-3'>
        <h2 className='text-xs lg:text-sm font-semibold flex items-center gap-2'><FaClipboardList className='size-5 mb-1' /> Order {index + 1}</h2>
        <div>
          {order.status === 'pending' && <div className='tooltip' data-tip={order.status}><MdOutlinePendingActions className='size-5 text-warning' /></div>}
          {order.status === 'processing' && <div className='tooltip' data-tip={order.status}><FiLoader className='size-5 text-violet-600' /></div>}
          {order.status === 'shipped' && <div className='tooltip' data-tip={order.status}><FaShippingFast className='size-5 text-info' /></div>}
          {order.status === 'delivered' && <div className='tooltip' data-tip={order.status}><MdOutlineInventory className='size-5 text-success' /></div>}
          {order.status === 'returned' && <div className='tooltip' data-tip={order.status}><MdOutlineInventory className='size-5 text-error' /></div>}
          {order.status === 'cancelled' && <div className='tooltip' data-tip={order.status}><AiOutlineClose className='size-5 text-error' /></div>}
        </div>
      </div>
      <div className='text-[10px] lg:text-xs mb-4 px-3 text-base-content/60'>{formatDate(order.createdAt)}</div>
      <div className="w-full flex items-center h-14 lg:h-20 p-2 bg-base-200 rounded-2xl ps-3 lg:ps-5">
        <GiShoppingBag className='size-12 text-base-content/50' />
        <img loading="lazy" className="size-full object-contain" src={`${order.paymentStatus === 'paid' ? '/paid-alt.svg' : '/unpaid.svg'}`} alt="" />
      </div>
      <button
        onClick={() => {
          modalRef.current?.showModal()
          setSelectedOrder(order)
          console.log(order.id)
        }}
        className='btn btn-block rounded-xl my-2 btn-sm'>View</button>
    </div>
  )
}
