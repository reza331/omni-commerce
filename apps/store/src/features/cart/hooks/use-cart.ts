import { useQuery } from '@tanstack/react-query'
import { cartApi } from '../services/cart.service'
import { CartResponse, NormalizedError } from '@repo/shared'
import { useHasAuthCookies } from '@/features/auth/stores/auth-store'

export default function useCart() {
    const hasAuthCookies = useHasAuthCookies()
    return useQuery<CartResponse | null, NormalizedError>({
        queryKey: ['cart'],
        queryFn: async ({signal}) => {
            return (await cartApi.getCart(signal)).data
        },
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 && error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
        enabled: hasAuthCookies
    })
}
