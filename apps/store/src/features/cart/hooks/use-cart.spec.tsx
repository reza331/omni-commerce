import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useCart from './use-cart'
import { cartApi } from '../services/cart.service'
import { NormalizedError } from '@repo/shared'

const { getCartMock, hasAuthCookiesMock } = vi.hoisted(() => ({
    getCartMock: vi.fn(),
    hasAuthCookiesMock: vi.fn()
}))

vi.mock('../services/cart.service', () => ({
    cartApi: {
        getCart: getCartMock
    }
}))

vi.mock('@/features/auth/stores/auth-store', () => ({
    useHasAuthCookies: hasAuthCookiesMock
}))

describe('useCart', () => {
    let queryClient: QueryClient

    beforeEach(() => {
        vi.clearAllMocks()

        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false
                }
            }
        })

        hasAuthCookiesMock.mockReturnValue(true)
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should fetch cart', async () => {
        const cart = {
            items: [],
            total: 0
        }

        getCartMock.mockResolvedValue({ data: cart })

        const { result } = renderHook(() => useCart(), { wrapper })

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(getCartMock).toHaveBeenCalledOnce()
        expect(result.current.data).toEqual(cart)
    })

    it('should not fetch cart when user has no auth cookies', () => {
        hasAuthCookiesMock.mockReturnValue(false)

        renderHook(() => useCart(), { wrapper })

        expect(getCartMock).not.toHaveBeenCalled()
    })

    it('should handle API error', async () => {
        const error = {
            code: 'HTTP_ERROR',
            message: 'Something went wrong',
            status: 400
        } as NormalizedError

        getCartMock.mockRejectedValue(error)

        const { result } = renderHook(() => useCart(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toEqual(error)
        expect(getCartMock).toHaveBeenCalledOnce()
    })
})