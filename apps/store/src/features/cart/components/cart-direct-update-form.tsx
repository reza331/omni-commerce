import { useLock } from '@/features/auth/stores/auth-store';
import { CartItem, ProductResponse, useMount } from '@repo/shared';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { AiOutlinePlus } from 'react-icons/ai'
import { BiCartAdd } from 'react-icons/bi';
import { BsFillPencilFill } from 'react-icons/bs';
import { HiShoppingCart } from 'react-icons/hi';

export default function CartDirectUpdateForm(
    { cartItem, data, directChange }: {
        cartItem: CartItem,
        data: ProductResponse,
        directChange: (productId: string, quantity: number) => void
    }) {
    const triggerRef = useRef<HTMLDivElement>(null)
    const { register, handleSubmit, formState: { errors }, reset } = useForm<{ quantity: string }>()
    const directUpdate = async (data: { quantity: string }) => {
        directChange(cartItem.productId, +data.quantity)
        triggerRef.current?.focus()
        triggerRef.current?.blur()
        reset()
    }
    const inputRef = useRef<HTMLInputElement>(null)
    const { ref: registerRef, ...field } = register('quantity', {
        min: { value: 1, message: 'Quantity cannot be below 0' },
        max: {
            value: data.data.available,
            message: 'Quantity cannot be higher than available stock'
        }
    })
    const isMutating = useIsMutating({ mutationKey: ['cart', 'update'] })
    const isFetching = useIsFetching({ queryKey: ['cart'] })
    const { mount } = useMount()
    const lock = useLock()
    return (
        <>
            <div className="dropdown dropdown-end">
                <button onClick={() => inputRef.current?.focus()}>
                    <div ref={triggerRef} tabIndex={0} className="btn btn-circle btn-sm bg-base-100"><HiShoppingCart /></div>
                </button>
                <div tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-2xl z-1 w-40 p-1 border-2 border-base-content/40">
                    <form onSubmit={handleSubmit(directUpdate)} tabIndex={-1} className="flex flex-col ">
                        <div className='flex items-center gap-1'>
                            <input
                                {...field}
                                ref={(element) => {
                                    registerRef(element)
                                    inputRef.current = element
                                }}
                                min={1}
                                max={data.data.available}
                                defaultValue={1} className="input input-xs w-full outline-0 border-0 ring-0"
                                placeholder="Qauntity"
                                disabled={lock || !mount || !!isMutating || !!isFetching}
                                type="number" />
                            <button disabled={lock || !mount || !!isMutating || !!isFetching} type="submit" className="flex justify-center items-center btn btn-xs btn-circle ring-0 border-0 outline-0 text-white bg-sky-800">
                                <AiOutlinePlus />
                            </button>
                        </div>
                        {errors.quantity && <div className='text-[10px] text-error ps-3 mt-1'>{errors.quantity.message}</div>}
                    </form>
                </div>
            </div>
        </>
    )
}
