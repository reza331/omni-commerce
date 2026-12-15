import { authSignalKey } from '@/features/auth/components/auth-sync'
import { CartItem, isNormalizedError } from '@repo/shared'
import { createElement, useState } from 'react'
import { toast } from 'sonner'
import { cartApi } from '../services/cart.service'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import ErrorToast from '@/shared/components/toasts/error-toast'
import useCartUpdate from './use-cart-update'

export default function useCartItemLogic(cartItem: CartItem) {
  const [deleteLoading, setDeleteLoading] = useState(false)
  const qc = useQueryClient()
  const router = useRouter()
  const { updateQuantity } = useCartUpdate()
  const deleteHandler = async () => {
    if (deleteLoading) return
    try {
      setDeleteLoading(true)
      await cartApi.removeFromCart(cartItem.productId)
      await qc.invalidateQueries({ queryKey: ['cart'] })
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
      setDeleteLoading(false)
    }
  }
  const increaseItem = () => {
    updateQuantity({ productId: cartItem.productId, quantity: cartItem.quantity + 1 })
  }
  const decreaseItem = () => {
    updateQuantity({ productId: cartItem.productId, quantity: cartItem.quantity - 1 })
  }
  return { deleteLoading, deleteHandler, increaseItem, decreaseItem }
}
