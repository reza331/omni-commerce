
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useCart from '../hooks/use-cart'
import useCartMutation from '../hooks/use-cart-mutation'
import { cartApi } from '../services/cart.service'
import { productsApi } from '@/features/products/services/product.service'
import { useAuthState } from '@/features/auth/stores/auth-store'
import React from 'react'

const mocks = vi.hoisted(() => ({
    getCart: vi.fn(),
    addToCart: vi.fn(),
    getOneByID: vi.fn(),
}))

vi.mock('../services/cart.service', () => ({
    cartApi: {
        getCart: mocks.getCart,
        addToCart: mocks.addToCart,
    }
}))

vi.mock('@/features/products/services/product.service', () => ({
    productsApi: {
        getOneByID: mocks.getOneByID,
    }
}))

vi.mock('sonner', () => ({
    toast: {
        custom: vi.fn(),
    }
}))

vi.mock('@/shared/components/toasts/normal-toast', () => ({
    default: () => null,
}))

vi.mock('@/shared/components/toasts/error-toast', () => ({
    default: () => null,
}))

function CartProbe() {
    const { data, isLoading } = useCart()
    const addMutation = useCartMutation()

    const quantity = data?.data.items.find(
        item => item.productId === 'p1'
    )?.quantity ?? 0

    return (
        <>
            <span data-testid="quantity">{quantity}</span>
            <span data-testid="cart-status">
                {isLoading ? 'loading' : 'ready'}
            </span>

            <button
                onClick={() => addMutation.mutate({
                    productId: 'p1',
                    quantity: 2,
                })}
            >
                Add product
            </button>
        </>
    )
}
describe('Cart Add Integration', () => {
    let queryClient: QueryClient

    let serverCart: {
        data: {
            items: { productId: string; quantity: number }[]
        }
    }

    beforeEach(() => {
        vi.clearAllMocks()
        localStorage.clear()

        serverCart = {
            data: {
                items: [],
            }
        }

        useAuthState.setState({
            hasAuthCookies: true,
            lock: false,
        })

        mocks.getCart.mockImplementation(async () => ({
            data: serverCart,
        }))

        mocks.getOneByID.mockResolvedValue({
            data: {
                data: {
                    available: 10,
                }
            }
        })

        mocks.addToCart.mockImplementation(async (item) => {
            const existing = serverCart.data.items.find(
                i => i.productId === item.productId
            )

            if (existing) {
                existing.quantity += item.quantity
            } else {
                serverCart.data.items.push(item)
            }

            return { data: item }
        })

        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
                mutations: { retry: false },
            }
        })
    })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    it('should update cart after successfully adding a product', async () => {
        const { getByRole, getByTestId } = render(
            <CartProbe />,
            { wrapper }
        )

        await waitFor(() => {
            expect(mocks.getCart).toHaveBeenCalledOnce()
        })

        expect(getByTestId('quantity').textContent).toBe('0')

        await waitFor(() => {
            expect(getByTestId('cart-status').textContent).toBe('ready')
        })

        expect(mocks.getCart).toHaveBeenCalledOnce()

        fireEvent.click(getByRole('button', { name: 'Add product' }))

        await waitFor(() => {
            expect(getByTestId('quantity').textContent).toBe('2')
        })

        expect(mocks.getOneByID).toHaveBeenCalledWith('p1')
        expect(mocks.addToCart).toHaveBeenCalledWith({
            productId: 'p1',
            quantity: 2,
        })

        expect(mocks.getCart).toHaveBeenCalledTimes(2)
    })
})
