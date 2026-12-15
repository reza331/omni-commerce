'use client'
import { useAuthStateActions } from '@/features/auth/stores/auth-store'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export default function Providers({ hasAuthCookies, children }: { hasAuthCookies: boolean, children?: ReactNode }) {

    const [queryClient] = useState(() => new QueryClient())
    const { setHasAuthCookies } = useAuthStateActions()

    useEffect(() => {
        setHasAuthCookies(hasAuthCookies)
    }, [hasAuthCookies])

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

}
