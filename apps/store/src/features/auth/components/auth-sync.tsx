'use client'
import { useEffect } from "react"
import type { PropsWithChildren } from "react"
import { useQueryClient } from "@tanstack/react-query"

export const authSignalKey = 'auth-change-signal'

export default function AuthSync({ children }: PropsWithChildren) {
    const qc = useQueryClient()
    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === authSignalKey) {
                console.log('executed');
                qc.setQueryData(['me'], { data: null })
                qc.refetchQueries({ queryKey: ['me'] })
            }
        }
        window.addEventListener('storage', handler)
        return () => {
            window.removeEventListener('storage', handler)
        }
    }, [])
    return <>{children}</>
}