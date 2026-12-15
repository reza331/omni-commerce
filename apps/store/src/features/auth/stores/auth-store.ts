import { create } from "zustand";

type AuthState = {
    hasAuthCookies: boolean
    actions: {
        setHasAuthCookies: (value: boolean) => void;
    }
}

export const useAuthState = create<AuthState>((set) => ({
    hasAuthCookies: false,
    actions: {
        setHasAuthCookies: (state) => (set(() => ({ hasAuthCookies: state })))
    }
}))

export const useHasAuthCookies = () => useAuthState((state) => state.hasAuthCookies)
export const useAuthStateActions = () => useAuthState((state) => state.actions)