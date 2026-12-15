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
            if (error.status === 401) return false
            return failureCount < 3
        },
        enabled: hasAuthCookies
    })
}
