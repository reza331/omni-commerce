import { describe, it, expect, vi, beforeEach } from 'vitest'
import { authApi } from './auth.service'
import { api } from '@/shared/libs/api/api'

vi.mock('@/shared/libs/api/api', () => ({
    api: vi.fn(),
}))

describe('authApi', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should login with credentials', async () => {
        const loginData = {
            email: 'customer@alpha.test',
            password: 'Password123!',
        }

        vi.mocked(api).mockResolvedValue({ data: {} } as never)

        await authApi.login(loginData)

        expect(api).toHaveBeenCalledWith('/auth/login', {
            method: 'POST',
            body: JSON.stringify(loginData),
            credentials: 'include',
            signal: undefined,
        })
    })

    it('should get current user with credentials', async () => {
        const controller = new AbortController()

        vi.mocked(api).mockResolvedValue({ data: {} } as never)

        await authApi.me(controller.signal)

        expect(api).toHaveBeenCalledWith('/proxy/auth/me', {
            credentials: 'include',
            signal: controller.signal,
        })
    })

    it('should logout with credentials', async () => {
        vi.mocked(api).mockResolvedValue({ data: null } as never)

        await authApi.logout()

        expect(api).toHaveBeenCalledWith('/auth/logout', {
            method: 'POST',
            credentials: 'include',
            signal: undefined,
        })
    })
})