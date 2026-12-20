import { useQuery } from '@tanstack/react-query'
import { cartApi } from '../services/cart.service'
import { CartResponse, NormalizedError } from '@repo/shared'
import { useHasAuthCookies } from '@/features/auth/stores/auth-store'

export default function useCart() {
    const hasAuthCookies = useHasAuthCookies()
    return useQuery<CartResponse | null, NormalizedError>({
        queryKey: ['cart'],
        queryFn: async () => {
            return (await cartApi.getCart()).data
        },
        retry: (failureCount, error) => {
            if (error.status === 401) return false
            return failureCount < 2
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
        enabled: hasAuthCookies
    })
}
