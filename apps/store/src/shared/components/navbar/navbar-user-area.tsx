'use client'
import { authApi } from "@/features/auth/services/auth.service"
import { useAuthActions, useUser, useUserLoading } from "@/features/auth/stores/auth-store"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { toast } from "sonner"
import Link from "next/link"
import { authSignalKey } from "@/features/auth/components/me-layout"

export default function NavbarUserArea() {

    const [isLogoutLoading, setIsLogoutLoading] = useState(false)
    const user = useUser()
    const loading = useUserLoading()
    const queryClient = useQueryClient()
    const { setUser } = useAuthActions()

    const logOutHanlder = async () => {
        if (isLogoutLoading) return
        setIsLogoutLoading(true)
        try {
            await authApi.logout()
            setUser(null)
            queryClient.removeQueries({
                queryKey: ['me']
            })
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

    if (loading) return <div className="loading loading-dots loading-xs"></div>

    return (
        <div>
            {!user && <Link href={'/login'} className="btn-md text-xs btn btn-ghost rounded-2xl">Login</Link>}
            {
                user &&
                <div className="flex items-center gap-1">
                    <div className="bg-base-300 size-10 flex items-center justify-center rounded-full btn btn-ghost">
                        RE
                    </div>
                    <button disabled={isLogoutLoading} onClick={logOutHanlder} className="btn-md text-xs btn btn-ghost rounded-2xl">
                        {isLogoutLoading ? <div className="loading loading-dots loading-xs"></div> : 'Logout'}
                    </button>
                </div>
            }
        </div>
    )
}
