import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, waitFor, act } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import LoginForm from './login-form'
import { authApi } from '../services/auth.service'

const mocks = vi.hoisted(() => ({
    login: vi.fn(),
    getData: vi.fn(),
    routerReplace: vi.fn(),
    routerRefresh: vi.fn(),
}))

vi.mock('../services/auth.service', () => ({
    authApi: {
        login: mocks.login,
    }
}))

vi.mock('../hooks/use-get-user-data', () => ({
    default: () => ({
        getData: mocks.getData,
    })
}))

vi.mock('./sync', () => ({
    authSignalKey: 'auth-signal',
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: mocks.routerReplace,
        refresh: mocks.routerRefresh,
    })
}))

describe('LoginForm', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()
        localStorage.clear()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
            }
        })

        mocks.login.mockResolvedValue({})
        mocks.getData.mockResolvedValue(undefined)
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should login successfully and redirect to home', async () => {
        const { getByRole } = render(<LoginForm />, { wrapper })

        fireEvent.click(getByRole('button', { name: 'Login' }))

        await waitFor(() => {
            expect(mocks.login).toHaveBeenCalledWith({
                email: 'customer@alpha.test',
                password: 'Password123!',
            })
        })

        expect(mocks.getData).toHaveBeenCalledOnce()
        expect(localStorage.getItem('auth-signal')).toBeTruthy()
        expect(mocks.routerReplace).toHaveBeenCalledWith('/')
        expect(mocks.routerRefresh).toHaveBeenCalledOnce()
    })

    it('should display error message when login fails', async () => {
        mocks.login.mockRejectedValue({
            message: 'Invalid credentials',
        })

        const { getByRole, findByText } = render(<LoginForm />, { wrapper })

        fireEvent.click(getByRole('button', { name: 'Login' }))

        expect(await findByText('Invalid credentials')).toBeTruthy()

        expect(mocks.getData).not.toHaveBeenCalled()
        expect(mocks.routerReplace).not.toHaveBeenCalled()
        expect(mocks.routerRefresh).not.toHaveBeenCalled()
    })

    it('should disable login button while request is pending', async () => {
        let resolveLogin!: () => void

        mocks.login.mockReturnValue(
            new Promise<void>((resolve) => {
                resolveLogin = resolve
            })
        )

        const { getByRole } = render(<LoginForm />, { wrapper })

        const loginButton = getByRole('button', { name: 'Login' })

        fireEvent.click(loginButton)

        await waitFor(() => {
            expect(loginButton.hasAttribute('disabled')).toBe(true)
        })

        expect(mocks.login).toHaveBeenCalledOnce()

        await act(async () => {
            resolveLogin()
        })

        expect(loginButton.hasAttribute('disabled')).toBe(true)
    })
})