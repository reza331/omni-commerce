'use client'
import { authApi } from "@/features/auth/services/auth.service"
import { useState } from "react"
import Link from "next/link"
import { authSignalKey } from "@/features/auth/components/sync"
import useMe from "@/features/auth/hooks/use-me"
import { toast } from "sonner"
import { isNormalizedError, useMount } from "@repo/shared"
import { FaClipboardList, FaUserAlt } from "react-icons/fa"
import useWallet from "@/features/wallet/hooks/use-wallet"
import { IoWallet } from "react-icons/io5"
import useClearUserData from "@/features/auth/hooks/use-clear-user-data"
import { AiOutlineUser } from "react-icons/ai"

export default function NavbarUserArea() {

    const [isLogoutLoading, setIsLogoutLoading] = useState(false)
    const { data, isLoading } = useMe()
    const { data: walletData, isError: walletIsError, isLoading: walletLoading, refetch } = useWallet()
    const { mount } = useMount()
    const { clear } = useClearUserData()

    const logOutHanlder = async () => {
        if (isLogoutLoading) return
        setIsLogoutLoading(true)
        try {
            await authApi.logout()
            await clear()
            localStorage.setItem(authSignalKey, crypto.randomUUID())
        } catch (error) {
            if (isNormalizedError(error) && error.status === 401) {
                await clear()
                localStorage.setItem(authSignalKey, crypto.randomUUID())
                return
            }
            console.log(error);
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
                    <div className="lg:hidden bg-base-300 size-10 flex items-center justify-center rounded-full btn btn-ghost">
                        {data.data.data.email.slice(0, 2).toUpperCase()}
                    </div>
                    {/* desktop dropdown */}
                    <div className="dropdown dropdown-center hidden lg:inline-block">
                        <div tabIndex={0} role="button" className="bg-base-300 size-10 flex items-center justify-center rounded-full btn btn-ghost">
                            {data.data.data.email.slice(0, 2).toUpperCase()}
                        </div>
                        <div tabIndex={-1} className="w-50 cursor-default mt-2 border-2 border-base-content/10 rounded-2xl dropdown-content bg-base-100 z-1 p-3 text-xs">
                            <div className="flex items-center gap-1 tooltip" data-tip={data.data.data.email}>
                                <FaUserAlt className="size-4" />
                                <div className="line-clamp-1 font-semibold">{data.data.data.email}</div>
                            </div>
                            <div className="flex items-center gap-1 mt-3">
                                {(walletData && !walletIsError) && <IoWallet className="size-4" />}
                                {(walletData && !walletIsError) && <div className="line-clamp-1 font-semibold">Balance : ${walletData?.data?.data.balance.toLocaleString()}</div>}
                                {walletLoading && <span className="loading loading-spinner loading-xs ms-4"></span>}
                                {walletIsError && <button onClick={() => refetch()} className="btn btn-xs p-1 bg-rose-800 text-white">Failed to load Wallet! Try again!</button>}
                            </div>
                            <div className="divider mt-1 mb-0" />
                            <ul className="menu p-0 m-0 text-xs w-full text-base-content/70">
                                <li><Link className="w-full flex items-center gap-2" href={'/profile'}><AiOutlineUser className="size-4" /> Profile</Link></li>
                                <li><Link className="w-full flex items-center gap-2" href={'/orders'}><FaClipboardList className="size-4" /> Orders</Link></li>
                            </ul>
                        </div>
                    </div>
                    {/*  */}
                    <button disabled={isLogoutLoading} onClick={logOutHanlder} className="btn-md text-xs btn btn-ghost rounded-2xl">
                        {isLogoutLoading ? <div className="loading loading-dots loading-xs"></div> : 'Logout'}
                    </button>
                </div>
            }
        </div>
    )
}
