import { CartItem, CartResponse } from "@repo/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cartApi } from "../services/cart.service";
import { createElement, useCallback, useRef } from "react";
import { toast } from "sonner";
import ErrorToast from "@/shared/components/toasts/error-toast";

export default function useCartUpdate() {
    const qc = useQueryClient()
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const mutation = useMutation({
        mutationKey: ['cart', 'update'],
        mutationFn: (item: CartItem) => cartApi.updateCart(item),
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
    const updateQuantity = useCallback((item: CartItem) => {
        qc.setQueryData<CartResponse>(['cart'], oldData => {
            if (!oldData) return oldData;
            return {
                ...oldData,
                data: {
                    ...oldData.data,
                    items: oldData.data.items.map(cartItem =>
                        cartItem.productId === item.productId
                            ? { ...cartItem, quantity: item.quantity }
                            : cartItem
                    )
                }
            }
        })
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
            mutation.mutate(item)
        }, 400)
    }, [qc, mutation.mutate])
    return { updateQuantity }
}
