import { CartItem } from "@repo/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartApi } from "../services/cart.service";
import { createElement } from "react";
import { toast } from "sonner";
import ErrorToast from "@/shared/components/toasts/error-toast";
import { cartSignalKey, lockSignalKey } from "@/features/auth/components/sync";
import { useAuthStateActions } from "@/features/auth/stores/auth-store";

export default function useCartUpdate() {
    const qc = useQueryClient()
    const { setLock } = useAuthStateActions()
    return useMutation({
        mutationKey: ['cart', 'update'],
        onMutate: () => {
            localStorage.setItem(lockSignalKey, '1')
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
        onSettled: () => {
            if (qc.isMutating({ mutationKey: ['cart'] }) === 1) {
                localStorage.setItem(lockSignalKey, '0')
                setLock(false)
                qc.invalidateQueries({ queryKey: ['cart'] })
            }
        }
    })
}
