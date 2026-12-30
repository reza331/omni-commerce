import { api } from "@/shared/libs/api/api"
import { WalletResponse } from "@repo/shared"

export const walletApi = {
    getWallet: (signal?: AbortSignal) => {
        return api<WalletResponse>('/proxy/wallet')
    },
}