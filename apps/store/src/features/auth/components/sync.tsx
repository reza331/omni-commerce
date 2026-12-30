'use client'
import { useEffect } from "react"
import type { PropsWithChildren } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { useCartQuoteActions } from "@/features/cart/stores/quote-store"
import { useAuthStateActions } from "../stores/auth-store"
import { useRouter } from "next/navigation"

export const authSignalKey = 'auth-change-signal'
export const cartSignalKey = 'cart-change-signal'
export const productsSignalKey = 'product-change-signal'
export const lockSignalKey = 'lock-signal'

export default function Sync({ children }: PropsWithChildren) {
    const qc = useQueryClient()
    const { setQuote } = useCartQuoteActions()
    const { setLock, setHasAuthCookies } = useAuthStateActions()
    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === authSignalKey) {
                setHasAuthCookies(true)
                qc.setQueryData(['me'], { data: null })
                qc.setQueryData(['cart'], { data: null })
                qc.refetchQueries({ queryKey: ['me'] })
                qc.refetchQueries({ queryKey: ['cart'] })
            }
            if (e.key === cartSignalKey) {
                setQuote(null)
                qc.refetchQueries({ queryKey: ['cart'] })
            }
            if (e.key === productsSignalKey) {
                qc.refetchQueries({ queryKey: ['products'] })
            }
            if (e.key === lockSignalKey) {
                if (e.newValue === '1') {
                    setLock(true)
                }
                if (e.newValue === '0') {
                    setLock(false)
                }
            }
        }
        window.addEventListener('storage', handler)
        return () => {
            window.removeEventListener('storage', handler)
        }
    }, [qc, setQuote, setLock])
    return <>{children}</>
}