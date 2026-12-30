import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useQuotelogic from './use-quote-logic'
import { purchaseApi } from '@/features/orders/services/orders.services'
import React from 'react'

const { createQuoteMock, setQuoteMock, showModalMock } = vi.hoisted(() => ({
    createQuoteMock: vi.fn(),
    setQuoteMock: vi.fn(),
    showModalMock: vi.fn()
}))

vi.mock('@/features/orders/services/orders.services', () => ({
    purchaseApi: {
        createQuote: createQuoteMock
    }
}))

vi.mock('../stores/quote-store', () => ({
    useCartQuoteActions: () => ({ setQuote: setQuoteMock })
}))

vi.mock('../stores/deleting-store', () => ({
    useIsDeleting: () => false
}))

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        replace: vi.fn()
    })
}))

vi.mock('sonner', () => ({
    toast: {
        custom: vi.fn()
    }
}))

vi.mock('@/shared/components/toasts/error-toast', () => ({
    default: () => null
}))

describe('useQuotelogic', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should create quote and save it successfully', async () => {
        const quote = {
            id: 'quote-1',
            currency: 'IRR',
            lines: []
        }

        createQuoteMock.mockResolvedValue({
            data: quote
        })

        const { result } = renderHook(() => useQuotelogic())

        result.current.modalRef.current = {
            showModal: showModalMock
        } as unknown as HTMLDialogElement

        await act(async () => {
            await result.current.createQuote()
        })

        expect(createQuoteMock).toHaveBeenCalledOnce()
        expect(setQuoteMock).toHaveBeenCalledWith(quote)
        expect(showModalMock).toHaveBeenCalledOnce()
        expect(result.current.quoteLoading).toBe(false)
        expect(result.current.isError).toBe(false)
    })

    it('should handle quote creation error', async () => {
        createQuoteMock.mockRejectedValue({
            status: 500,
            code: 'HTTP_ERROR',
            message: 'Server error'
        })

        const { result } = renderHook(() => useQuotelogic())

        await act(async () => {
            await result.current.createQuote()
        })

        expect(setQuoteMock).not.toHaveBeenCalled()
        expect(showModalMock).not.toHaveBeenCalled()
        expect(result.current.isError).toBe(true)
        expect(result.current.quoteLoading).toBe(false)
    })

    it('should prevent duplicate quote requests while loading', async () => {
        let resolveQuote!: (value: unknown) => void

        createQuoteMock.mockImplementation(() => new Promise(resolve => {
            resolveQuote = resolve
        }))

        const { result } = renderHook(() => useQuotelogic())

        let firstPromise: Promise<unknown>

        act(() => {
            firstPromise = result.current.createQuote()
        })

        expect(result.current.quoteLoading).toBe(true)

        await act(async () => {
            await result.current.createQuote()
        })

        expect(createQuoteMock).toHaveBeenCalledOnce()

        await act(async () => {
            resolveQuote!({
                data: {
                    id: 'quote-1',
                    currency: 'IRR',
                    lines: []
                }
            })

            await firstPromise!
        })

        expect(result.current.quoteLoading).toBe(false)
    })

    it('should handle empty cart error', async () => {
        createQuoteMock.mockRejectedValue({
            status: 422,
            code: 'VALIDATION_ERROR',
            message: 'No item found in your cart!'
        })

        const { result } = renderHook(() => useQuotelogic())

        await act(async () => {
            await result.current.createQuote()
        })

        expect(result.current.isError).toBe(true)
        expect(result.current.emptyCartError).toBe(true)
        expect(result.current.quoteLoading).toBe(false)

        expect(setQuoteMock).not.toHaveBeenCalled()
        expect(showModalMock).not.toHaveBeenCalled()
    })

    it('should reset emptyCartError after 1500ms', async () => {
        vi.useFakeTimers()

        createQuoteMock.mockRejectedValue({
            status: 422,
            code: 'VALIDATION_ERROR',
            message: 'No item found in your cart!'
        })

        const { result } = renderHook(() => useQuotelogic())

        await act(async () => {
            await result.current.createQuote()
        })

        expect(result.current.emptyCartError).toBe(true)

        act(() => {
            vi.advanceTimersByTime(1500)
        })

        expect(result.current.emptyCartError).toBe(false)
    })

})