import { api } from "@/api/api";
import { AuthLogin, User } from "@repo/shared";

export const authApi = {
    login: (loginData: AuthLogin) => {
        return api<User>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(loginData),
            credentials: 'include'
        })
    },
    me: () => {
        return api<{ data: User }>('/proxy/auth/me', {
            credentials: 'include'
        })
    },
    logout: () => {
        return api('/auth/logout', {
            method:'POST',
            credentials: 'include'
        })
    }
}