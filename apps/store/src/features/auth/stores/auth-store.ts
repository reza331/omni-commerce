import { User } from "@repo/shared";
import { create } from 'zustand'

interface AuthStore {
    user: User | null
    loading: boolean,
    actions: {
        setUser: (user: User | null) => void
        setLoading: (loading: boolean) => void
    }
}

const useAuthStore = create<AuthStore>((set) => ({
    user: null,
    loading: true,
    actions: {
        setUser: (newState) => set(() => ({ user: newState })),
        setLoading: (newState) => set(() => ({ loading: newState }))
    }
}))

export const useUser = () => useAuthStore((state) => state.user)
export const useUserLoading = () => useAuthStore((state) => state.loading)
export const useAuthActions = () => useAuthStore((state) => state.actions)