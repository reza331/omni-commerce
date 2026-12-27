import { create } from "zustand";

type AuthState = {
    hasAuthCookies: boolean
    lock: boolean
    actions: {
        setHasAuthCookies: (value: boolean) => void;
        setLock: (value: boolean) => void;
    }
}

export const useAuthState = create<AuthState>((set) => ({
    lock: false,
    hasAuthCookies: false,
    actions: {
        setHasAuthCookies: (state) => (set(() => ({ hasAuthCookies: state }))),
        setLock: (state) => (set(() => ({ lock: state }))),
    }
}))

export const useHasAuthCookies = () => useAuthState((state) => state.hasAuthCookies)
export const useLock = () => useAuthState((state) => state.lock)
export const useAuthStateActions = () => useAuthState((state) => state.actions)