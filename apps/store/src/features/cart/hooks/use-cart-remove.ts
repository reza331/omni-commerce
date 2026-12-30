import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartApi } from "../services/cart.service";
import { cartSignalKey, lockSignalKey } from "@/features/auth/components/sync";
import { useAuthStateActions } from "@/features/auth/stores/auth-store";
import { useIsDeletingActions } from "../stores/deleting-store";
import { useState } from "react";
import { useCartQuoteActions } from "../stores/quote-store";

export default function useCartRemove() {
    const qc = useQueryClient()
    const { setLock } = useAuthStateActions()
    const { setDeleting } = useIsDeletingActions()
    const [deleteLoading, setDeleteLoading] = useState(false)
    const { setQuote } = useCartQuoteActions()
    const deleteMutation = useMutation({
        mutationKey: ['cart', 'remove'],
        mutationFn: (productId: string) => cartApi.removeFromCart(productId),
        onMutate: () => {
            setQuote(null)
            localStorage.setItem(lockSignalKey, '1')
            setLock(true)
            setDeleting(true)
            setDeleteLoading(true)
        },
        onSuccess: () => {
            localStorage.setItem(cartSignalKey, crypto.randomUUID())
        },
        onSettled: async () => {
            if (qc.isMutating({ mutationKey: ['cart'] }) === 1) {
                localStorage.setItem(lockSignalKey, '0')
                await qc.invalidateQueries({ queryKey: ['cart'] })
                setLock(false)
                setDeleting(false)
                setDeleteLoading(false)
            }
        }
    })
    return { deleteMutation, deleteLoading }
}
