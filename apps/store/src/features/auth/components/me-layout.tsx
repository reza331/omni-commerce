'use client'
import { PropsWithChildren, useEffect } from "react"
import { useAuthActions } from "../stores/auth-store"
import useMe from "../hooks/use-me"

export const authSignalKey = 'auth-change-signal'

export default function MeLayout({ children }: PropsWithChildren) {
    const { data, isLoading, isSuccess, isError, error , refetch} = useMe()
    const { setUser, setLoading } = useAuthActions()
    useEffect(() => {
        setLoading(isLoading)
        if (isSuccess && data.data) {
            setUser(data.data.data)
        }
        if (isError && error.status === 401) {
            setUser(null)
        }
    }, [data, isLoading, isSuccess, isError, error, setUser, setLoading])
    useEffect(() => {
        const handler = (e: StorageEvent) => {
            if (e.key === 'auth-change-signal') {
                refetch()
            }
        }
        window.addEventListener('storage', handler)
        return () => {
            window.removeEventListener('storage', handler)
        }
    }, [])
    return <>{children}</>
}