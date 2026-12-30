'use client'
import RequireLogin from "@/features/auth/components/require-login"
import useMe from "@/features/auth/hooks/use-me"
import useWallet from "@/features/wallet/hooks/use-wallet"
import { capitalize } from "@/shared/utils/utils"

export default function ProfilePage() {

    const { data, isError, refetch } = useMe()
    const { data: walletData, isError: walletIsError, refetch: walletRefetch } = useWallet()

    return (

        <main className="pt-16">
            <RequireLogin loadingElem={
                <div className="w-full h-[calc(100dvh-64px)] flex items-center justify-center gap-2">
                    <div className="loading loading-spinner"></div>
                    <div>Loading...</div>
                </div>
            }>
                <div className="w-full h-[calc(100dvh-64px)] flex items-center justify-center">
                    {
                        isError &&
                        <div className="flex items-center gap-2 text-rose-600 bg-base-100 rounded-2xl p-5">
                            Something went wrong!
                            <button onClick={() => refetch()} className="rounded-2xl btn btn-sm bg-rose-800 text-white">Retry</button>
                        </div>
                    }
                    {
                        (data && walletData) &&
                        <div className="bg-base-100 p-5 rounded-2xl shadow-sm w-80">
                            <div className="flex items-center gap-2">
                                <div className="select-none bg-base-300 rounded-full size-10 flex items-center justify-center">
                                    {data?.data?.data.email.slice(0, 2).toUpperCase()}
                                </div>
                                {data?.data?.data.name}
                            </div>
                            <div className="divider my-1"></div>
                            <div className="flex items-center gap-2 mt-2">
                                Email : {data?.data?.data.email}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                Role : {capitalize(data?.data?.data.role ?? '')}
                            </div>
                            {!walletIsError && <div className="flex items-center gap-2 mt-2">
                                Balance : ${walletData?.data?.data.balance.toLocaleString()}
                            </div>}
                            {walletIsError && <button onClick={() => walletRefetch()} className="btn btn-xs p-1 bg-rose-800 text-white">Failed to load Wallet! Try again!</button>}

                        </div>
                    }
                </div>
            </RequireLogin>
        </main>
    )
}
