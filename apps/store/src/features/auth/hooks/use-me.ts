import { useQuery } from "@tanstack/react-query";
import { authApi } from "../services/auth.service";
import type { NormalizedError, User } from "@repo/shared";
import { useHasAuthCookies } from "../stores/auth-store";

export default function useMe() {
    const hasAuthCookies = useHasAuthCookies()
    return useQuery<{ data: { data: User } | null }, NormalizedError>({
        queryKey: ['me'],
        queryFn: ({ signal }) => authApi.me(signal),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
            if (error.status && (error.status >= 400 && error.status < 500)) return false
            if (error.status && error.status >= 500) return failureCount < 3
            if (error.code === 'NETWORK_ERROR') return failureCount < 3
            return false
        },
        enabled: hasAuthCookies
    })
}
