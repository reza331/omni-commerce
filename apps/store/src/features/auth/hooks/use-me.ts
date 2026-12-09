import { useQuery } from "@tanstack/react-query";
import { authApi } from "../services/auth.service";
import type { NormalizedError, User } from "@repo/shared";

export default function useMe() {
    return useQuery<{ data: { data: User } | null }, NormalizedError>({
        queryKey: ['me'],
        queryFn: ({ signal }) => authApi.me(signal),
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
        refetchInterval: 1000 * 60 * 15,
        retry: 0
    })
}
