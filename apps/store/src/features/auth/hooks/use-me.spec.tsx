import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useMe from './use-me'

const { meMock, hasAuthCookiesMock } = vi.hoisted(() => ({
    meMock: vi.fn(),
    hasAuthCookiesMock: vi.fn(),
}))

vi.mock('../services/auth.service', () => ({
    authApi: {
        me: meMock,
    },
}))

vi.mock('../stores/auth-store', () => ({
    useHasAuthCookies: hasAuthCookiesMock,
}))

describe('useMe', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false,
                    retryDelay: 0
                },
            },
        })

        hasAuthCookiesMock.mockReturnValue(true)
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should fetch current user', async () => {
        const user = {
            id: 'user-1',
            email: 'customer@alpha.test',
        }

        const response = {
            data: { data: user },
        }

        meMock.mockResolvedValue(response)

        const { result } = renderHook(() => useMe(), { wrapper })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(meMock).toHaveBeenCalledOnce()
        expect(result.current.data).toEqual(response)
    })

    it('should not fetch current user when auth cookies are missing', async () => {
        hasAuthCookiesMock.mockReturnValue(false)

        const { result } = renderHook(() => useMe(), { wrapper })

        await waitFor(() => {
            expect(result.current.fetchStatus).toBe('idle')
        })

        expect(meMock).not.toHaveBeenCalled()
    })

    it('should not retry when request fails with 401', async () => {
        meMock.mockRejectedValue({
            status: 401,
            code: 'UNAUTHORIZED',
            message: 'Unauthorized',
        })

        const { result } = renderHook(() => useMe(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(meMock).toHaveBeenCalledOnce()
    })

    it('should retry when request fails with 500', async () => {
        meMock.mockRejectedValue({
            status: 500,
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Server error',
        })

        const { result } = renderHook(() => useMe(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(meMock).toHaveBeenCalledTimes(4)
    })

    it('should retry when request fails with network error', async () => {
        meMock.mockRejectedValue({
            status: 502,
            code: 'NETWORK_ERROR',
            message: 'Network error',
        })

        const { result } = renderHook(() => useMe(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(meMock).toHaveBeenCalledTimes(4)
    })
})