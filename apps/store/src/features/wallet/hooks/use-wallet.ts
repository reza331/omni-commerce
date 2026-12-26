import { useQuery } from "@tanstack/react-query";
import { walletApi } from "../services/wallet.service";
import { useHasAuthCookies } from "@/features/auth/stores/auth-store";

export default function useWallet() {
    const hasAuthCookies = useHasAuthCookies()
    return useQuery({
        queryKey: ['wallet'],
        queryFn: () => walletApi.getWallet(),
        staleTime: 1000 * 60 * 5,
        enabled: hasAuthCookies
    })
}
