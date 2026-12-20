import { CartItem } from "@repo/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartApi } from "../services/cart.service";
import { createElement } from "react";
import { toast } from "sonner";
import ErrorToast from "@/shared/components/toasts/error-toast";
import { cartSignalKey } from "@/features/auth/components/auth-sync";

export default function useCartUpdate() {
    const qc = useQueryClient()
    return useMutation({
        mutationKey: ['cart', 'update'],
        mutationFn: (item: CartItem) => cartApi.updateCart(item),
        onSuccess: () => {
            localStorage.setItem(cartSignalKey, crypto.randomUUID())
        },
        onError: () => {
            qc.invalidateQueries({ queryKey: ['cart'] });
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
