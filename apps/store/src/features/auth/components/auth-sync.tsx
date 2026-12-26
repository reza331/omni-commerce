'use client'
import { useEffect } from "react"
import type { PropsWithChildren } from "react"
import { useQueryClient } from "@tanstack/react-query"

export const authSignalKey = 'auth-change-signal'
export const cartSignalKey = 'cart-change-signal'
export const productsSignalKey = 'product-change-signal'

export default function AuthSync({ children }: PropsWithChildren) {
    const qc = useQueryClient()
    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === authSignalKey) {
                qc.setQueryData(['me'], { data: null })
                qc.setQueryData(['cart'], { data: null })
                qc.refetchQueries({ queryKey: ['me'] })
                qc.refetchQueries({ queryKey: ['cart'] })
            }
            if (e.key === cartSignalKey) {
                qc.refetchQueries({ queryKey: ['cart'] })
            }
            if (e.key === productsSignalKey) {
                qc.refetchQueries({ queryKey: ['products'] })
            }
        }
        window.addEventListener('storage', handler)
        return () => {
            window.removeEventListener('storage', handler)
        }
    }, [])
    return <>{children}</>
}