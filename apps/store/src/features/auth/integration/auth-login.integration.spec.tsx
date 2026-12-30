
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import LoginForm from '../components/login-form'
import Sync, { authSignalKey } from '../components/sync'
import { useHasAuthCookies } from '../stores/auth-store'

const mocks = vi.hoisted(() => ({
    login: vi.fn(),
    routerReplace: vi.fn(),
    routerRefresh: vi.fn(),
}))

vi.mock('../services/auth.service', () => ({
    authApi: {
        login: mocks.login,
    }
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: mocks.routerReplace,
        refresh: mocks.routerRefresh,
    })
}))

function AuthStateProbe() {
    const hasAuthCookies = useHasAuthCookies()

    return <span>{String(hasAuthCookies)}</span>
}

describe('Auth Login Integration', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        localStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            }
        })

        mocks.login.mockResolvedValue({})
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <Sync>{children}</Sync>
        </QueryClientProvider>
    )

    it('should synchronize auth state and invalidate user data after successful login', async () => {
        const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries')

        const { getByRole, getByText } = render(
            <>
                <LoginForm />
                <AuthStateProbe />
            </>,
            { wrapper }
        )

        fireEvent.click(getByRole('button', { name: 'Login' }))

        await waitFor(() => {
            expect(mocks.routerReplace).toHaveBeenCalledWith('/')
        })

        expect(mocks.login).toHaveBeenCalledOnce()
        expect(mocks.routerRefresh).toHaveBeenCalledOnce()
        expect(localStorage.getItem(authSignalKey)).toBeTruthy()

        expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['me'] })
        expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['cart'] })
        expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['wallet'] })
        expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['orders'] })

        window.dispatchEvent(new StorageEvent('storage', {
            key: authSignalKey,
            newValue: localStorage.getItem(authSignalKey),
        }))

        await waitFor(() => {
            expect(getByText('true')).toBeTruthy()
        })
    })
})
