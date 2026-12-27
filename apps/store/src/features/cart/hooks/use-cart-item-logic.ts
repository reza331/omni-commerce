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

export default function useCartItemLogic(cartItem: CartItem, data: ProductResponse | null | undefined) {
  const [deleteLoading, setDeleteLoading] = useState(false)
  const qc = useQueryClient()
  const router = useRouter()
  const cartUpdateMutation = useCartUpdate()
  const { setDeleting } = useIsDeletingActions()
  const { setLock } = useAuthStateActions()
  // 
  const deleteHandler = async () => {
    if (deleteLoading) return
    try {
      setDeleteLoading(true)
      setDeleting(true)
      localStorage.setItem(lockSignalKey, '1')
      setLock(true)
      await cartApi.removeFromCart(cartItem.productId)
      await qc.invalidateQueries({ queryKey: ['cart'] })
      localStorage.setItem(cartSignalKey, crypto.randomUUID())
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
    } finally {
      localStorage.setItem(lockSignalKey, '0')
      setLock(false)
      setDeleteLoading(false)
      setDeleting(false)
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
