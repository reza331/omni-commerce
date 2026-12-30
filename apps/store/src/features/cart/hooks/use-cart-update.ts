import { CartItem } from "@repo/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartApi } from "../services/cart.service";
import { createElement, useState } from "react";
import { toast } from "sonner";
import { cartSignalKey, lockSignalKey } from "@/features/auth/components/sync";
import { useAuthStateActions } from "@/features/auth/stores/auth-store";
import ErrorToast from "@/shared/components/toasts/error-toast";
import { useCartQuoteActions } from "../stores/quote-store";

export default function useCartUpdate() {
    const qc = useQueryClient()
    const { setLock } = useAuthStateActions()
    const [isUpdating, setIsUpdating] = useState(false)
    const { setQuote } = useCartQuoteActions()
    const cartUpdateMutation = useMutation({
        mutationKey: ['cart', 'update'],
        onMutate: () => {
            setQuote(null)
            localStorage.setItem(lockSignalKey, '1')
            setIsUpdating(true)
            setLock(true)
        },
        mutationFn: (item: CartItem) => cartApi.updateCart(item),
        onSuccess: () => {
            localStorage.setItem(cartSignalKey, crypto.randomUUID())
        },
        onError: () => {
            toast.custom(() => createElement(ErrorToast, { message: 'Something went wrong try again' }))
            return
        },
        onSettled: async () => {
            if (qc.isMutating({ mutationKey: ['cart'] }) === 1) {
                localStorage.setItem(lockSignalKey, '0')
                setLock(false)
                await qc.invalidateQueries({ queryKey: ['cart'] })
                setIsUpdating(false)
            }
        }
    })
    return { cartUpdateMutation, isUpdating }
}
