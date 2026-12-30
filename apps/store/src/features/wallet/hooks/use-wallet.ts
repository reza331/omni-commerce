import { useQuery } from "@tanstack/react-query";
import { walletApi } from "../services/wallet.service";
import { useHasAuthCookies } from "@/features/auth/stores/auth-store";
import { NormalizedError, WalletResponse } from "@repo/shared";

export default function useWallet() {
    const hasAuthCookies = useHasAuthCookies()
    return useQuery<{ data: WalletResponse | null }, NormalizedError>({
        queryKey: ['wallet'],
        queryFn: ({ signal }) => walletApi.getWallet(signal),
        staleTime: 1000 * 60 * 5,
        enabled: hasAuthCookies,
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 && error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
    })
}
