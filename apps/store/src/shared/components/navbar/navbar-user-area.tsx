'use client'
import { authApi } from "@/features/auth/services/auth.service"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"
import Link from "next/link"
import { authSignalKey } from "@/features/auth/components/auth-sync"
import useMe from "@/features/auth/hooks/use-me"

export default function NavbarUserArea() {

    const [isLogoutLoading, setIsLogoutLoading] = useState(false)
    const queryClient = useQueryClient()
    const { data, isLoading } = useMe()

    const logOutHanlder = async () => {
        if (isLogoutLoading) return
        setIsLogoutLoading(true)
        try {
            await authApi.logout()
            queryClient.setQueryData(['me'], { data: null })
            localStorage.setItem(authSignalKey, crypto.randomUUID())
        } catch (error) {
            toast.custom(() => (
                <div className="alert alert-soft alert-error">
                    Something went wrong , try again
                </div>
            ))
        } finally {
            setIsLogoutLoading(false)
        }
    }

    if (isLoading) return <div className="loading loading-dots loading-xs"></div>

    return (
        <div>
            {!data?.data?.data && <Link href={'/login'} className="btn-md text-xs btn btn-ghost rounded-2xl">Login</Link>}
            {
                data?.data?.data &&
                <div className="flex items-center gap-1">
                    <div className="bg-base-300 size-10 flex items-center justify-center rounded-full btn btn-ghost">
                        {data.data.data.email.slice(0, 2).toUpperCase()}
                    </div>
                    <button disabled={isLogoutLoading} onClick={logOutHanlder} className="btn-md text-xs btn btn-ghost rounded-2xl">
                        {isLogoutLoading ? <div className="loading loading-dots loading-xs"></div> : 'Logout'}
                    </button>
                </div>
            }
        </div>
    )
}
