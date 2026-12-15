'use client'
import { authApi } from "@/features/auth/services/auth.service"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import Link from "next/link"
import { authSignalKey } from "@/features/auth/components/auth-sync"
import useMe from "@/features/auth/hooks/use-me"
import { toast } from "sonner"
import { isNormalizedError, useMount } from "@repo/shared"

export default function NavbarUserArea() {

    const [isLogoutLoading, setIsLogoutLoading] = useState(false)
    const queryClient = useQueryClient()
    const { data, isLoading } = useMe()
    const { mount } = useMount()

    const logOutHanlder = async () => {
        if (isLogoutLoading) return
        setIsLogoutLoading(true)
        try {
            await authApi.logout()
            await queryClient.setQueryData(['me'], { data: null })
            await queryClient.cancelQueries({ queryKey: ['me'] })
            await queryClient.setQueryData(['cart'], { data: null })
            queryClient.cancelQueries({ queryKey: ['cart'] })
            localStorage.setItem(authSignalKey, crypto.randomUUID())
        } catch (error) {
            if (isNormalizedError(error) && error.status === 401) {
                await queryClient.cancelQueries({ queryKey: ['me'] })
                queryClient.removeQueries({ queryKey: ['me'] })
                await queryClient.setQueryData(['me'], { data: null })
                await queryClient.cancelQueries({ queryKey: ['cart'] })
                // queryClient.removeQueries({ queryKey: ['cart'] })
                await queryClient.setQueryData(['cart'], { data: null })
                localStorage.setItem(authSignalKey, crypto.randomUUID())
                return
            }
            toast.custom(() => (
                <div className="alert alert-error alert-soft text-xs">
                    Something went wrong , try again or refresh the page
                </div>
            ))
        } finally {
            setIsLogoutLoading(false)
        }
    }

    return (
        <div>
            {(isLoading || !mount) && <div className="loading loading-dots loading-xs"></div>}
            {(!isLoading && !data?.data?.data && mount) && <Link href={'/login'} className="btn-md text-xs btn btn-ghost rounded-2xl">Login</Link>}
            {
                (!isLoading && data?.data?.data) &&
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
