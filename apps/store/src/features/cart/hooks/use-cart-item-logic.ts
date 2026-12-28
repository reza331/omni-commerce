import { authSignalKey, cartSignalKey, lockSignalKey } from '@/features/auth/components/sync'
import { CartItem, isNormalizedError, ProductResponse } from '@repo/shared'
import { createElement, useState } from 'react'
import { toast } from 'sonner'
import { cartApi } from '../services/cart.service'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import ErrorToast from '@/shared/components/toasts/error-toast'
import useCartUpdate from './use-cart-update'
import { useIsDeletingActions } from '../stores/deleting-store'
import { useAuthStateActions } from '@/features/auth/stores/auth-store'
import useCartRemove from './use-cart-remove'

export default function useCartItemLogic(cartItem: CartItem, data: ProductResponse | null | undefined) {
  const qc = useQueryClient()
  const router = useRouter()
  const cartUpdateMutation = useCartUpdate()
  const { deleteLoading, deleteMutation } = useCartRemove()
  // 
  const deleteHandler = async () => {
    try {
      if(deleteLoading) return
      await deleteMutation.mutateAsync(cartItem.productId)
    } catch (error) {
      const isNormal = isNormalizedError(error)
      if (isNormal) {
        if (error.status === 404) {
          toast.custom(() => createElement(ErrorToast, { message: 'Item does not exist or deleted before , try again!' }))
          qc.invalidateQueries({ queryKey: ['cart'] })
        }
        if (error.status === 401) {
          toast.custom(() => createElement(ErrorToast, { message: 'Authentication failed! try login again.' }))
          qc.removeQueries({ queryKey: ['me'] })
          qc.removeQueries({ queryKey: ['cart'] })
          localStorage.setItem(authSignalKey, crypto.randomUUID())
          router.replace('/login')
        }
        if (error.status === 429) {
          toast.custom(() => createElement(ErrorToast, { message: 'Too many request! try later.' }))
        }
      }
    }
  }
  // 
  const directChange = (productId: string, quantity: number) => {
    if (cartUpdateMutation.isPending) return
    cartUpdateMutation.mutate({ productId, quantity })
  }
  // 
  const increaseItem = () => {
    if (cartUpdateMutation.isPending || cartItem.quantity === data?.data.available) return
    cartUpdateMutation.mutate({ productId: cartItem.productId, quantity: cartItem.quantity + 1 })
  }
  // 
  const decreaseItem = () => {
    if (cartUpdateMutation.isPending || cartItem.quantity === 1) return
    cartUpdateMutation.mutate({ productId: cartItem.productId, quantity: cartItem.quantity - 1 })
  }
  return { directChange, deleteLoading, deleteHandler, increaseItem, decreaseItem, isPending: cartUpdateMutation.isPending }
}
