import { api } from "@/shared/libs/api/api";
import type { AuthLogin, User } from "@repo/shared";

export const authApi = {
    login: (loginData: AuthLogin, signal?: AbortSignal) => {
        return api<User>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(loginData),
            credentials: 'include',
            signal
        })
    },
    me: (signal?: AbortSignal) => {
        return api<{ data: User }>('/proxy/auth/me', {
            credentials: 'include',
            signal
        })
    },
    logout: (signal?: AbortSignal) => {
        return api('/auth/logout', {
            method: 'POST',
            credentials: 'include',
            signal
        })
    }
}