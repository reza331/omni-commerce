import { CartItem, CartResponse } from '@repo/shared'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartApi } from '../services/cart.service'
import { toast } from 'sonner'
import ErrorToast from '../../../shared/components/toasts/error-toast'
import { createElement } from 'react'
import { productsApi } from '@/features/products/services/product.service'
import useCart from './use-cart'
import { cartSignalKey, lockSignalKey } from '@/features/auth/components/sync'
import NormalToast from '@/shared/components/toasts/normal-toast'
import { useAuthStateActions } from '@/features/auth/stores/auth-store'
import { useCartQuoteActions } from '../stores/quote-store'

export default function useCartMutation() {
    const { data, isError, isLoading, isLoadingError } = useCart()
    const qc = useQueryClient()
    const { setLock } = useAuthStateActions()
    const { setQuote } = useCartQuoteActions()

    return useMutation({
        mutationKey: ['cart', 'add'],
        mutationFn: async (item: CartItem) => {
            if (isError || isLoading || isLoadingError) throw new Error('CART_FAILED')
            const product = (await productsApi.getOneByID(item.productId)).data?.data
            const targetCurrentQuantity = data?.data.items.find(i => i.productId === item.productId)?.quantity
            const nextQuantity = (targetCurrentQuantity ?? 0) + item.quantity
            if (!product) throw new Error('FAILURE')
            if (nextQuantity > product.available || product.available < 1) throw new Error('OUT_OF_STOCK')
            return cartApi.addToCart(item)
        },
        onSuccess: () => {
            localStorage.setItem(cartSignalKey, crypto.randomUUID())
            if (qc.isMutating({ mutationKey: ['cart'] }) === 1) {
                toast.custom(() => createElement(NormalToast, { message: 'Item added successfully!' }))
            }
        },
        onMutate: async (variables) => {
            setQuote(null)
            localStorage.setItem(lockSignalKey, '1')
            setLock(true)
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
                if (error.message === 'CART_FAILED') {
                    toast.custom(() => createElement(ErrorToast, { message: `Failed to get current user's cart!` }))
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
                localStorage.setItem(lockSignalKey, '0')
                setLock(false)
                qc.invalidateQueries({ queryKey: ['cart'] })
            }
        }
    })
}
