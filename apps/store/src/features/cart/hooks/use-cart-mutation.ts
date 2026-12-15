import { CartItem, CartResponse } from '@repo/shared'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartApi } from '../services/cart.service'
import { toast } from 'sonner'
import ErrorToast from '../../../shared/components/toasts/error-toast'
import { createElement } from 'react'
import { productsApi } from '@/features/products/services/product.service'
import useCart from './use-cart'

export default function useCartMutation() {
    const { data } = useCart()
    const qc = useQueryClient()
    return useMutation({
        mutationKey: ['cart', 'add'],
        mutationFn: async (item: CartItem) => {
            const product = (await productsApi.getOneByID(item.productId)).data?.data
            const targetCurrentQuantity = data?.data.items.find(i => i.productId === item.productId)?.quantity
            const nextQuantity = (targetCurrentQuantity ?? 0) + item.quantity
            if (!product) throw new Error('FAILURE')
            if (nextQuantity > product.available || product.available < 1) throw new Error('OUT_OF_STOCK')
            return cartApi.addToCart(item)
        },
        onMutate: async (variables) => {
            await qc.cancelQueries({ queryKey: ['cart'] })
            qc.setQueryData<CartResponse>(['cart'], (oldData) => {
                if (!oldData) return oldData
                const existingItem = oldData.data.items.some(item => item.productId === variables.productId)
                return {
                    ...oldData,
                    data: {
                        ...oldData.data,
                        items: existingItem ?
                            oldData.data.items.map(item =>
                                item.productId === variables.productId
                                    ? { ...item, quantity: item.quantity + variables.quantity }
                                    : item
                            )
                            : [...oldData.data.items, variables],
                    },
                }
            })
        },
        onError: (error, variables) => {
            qc.setQueryData<CartResponse>(['cart'], (oldData) => {
                if (!oldData) return oldData
                return {
                    ...oldData,
                    data: {
                        ...oldData.data,
                        items: oldData.data.items
                            .map(item =>
                                item.productId === variables.productId
                                    ? {
                                        ...item,
                                        quantity: item.quantity - variables.quantity,
                                    }
                                    : item
                            )
                            .filter(item => item.quantity > 0),
                    },
                }
            })
            if (error instanceof Error) {
                if (error.message === 'FAILURE') {
                    toast.custom(() => createElement(ErrorToast, { message: 'Failed to get product detail!' }))
                    return
                }
                if (error.message === 'OUT_OF_STOCK') {
                    toast.custom(() => createElement(ErrorToast, { message: 'Product is out of stock or not available!' }))
                    return
                }
            }
            toast.custom(() => createElement(ErrorToast, { message: 'Something went wrong try again' }))
            return
        },
        onSettled: () => {
            if (qc.isMutating({ mutationKey: ['cart'] }) === 1) {
                qc.invalidateQueries({ queryKey: ['cart'] })
            }
        }
    })
}
