import { api } from "@/api/api"
import { WalletResponse } from "@repo/shared"

export const walletApi = {
    getWallet: () => {
        return api<WalletResponse>('/proxy/wallet')
    },
}