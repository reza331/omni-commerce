import { CheckoutQuoteResponse } from "@repo/shared";
import { create } from "zustand";

interface QuoteStore {
    quote: CheckoutQuoteResponse | null,
    actions: {
        setQuote: (q: CheckoutQuoteResponse | null) => void
    }
}

const useQuoteStore = create<QuoteStore>((set) => ({
    quote: null,
    actions: {
        setQuote: (q) => set(() => ({ quote: q }))
    }
}))

export const useCartQuote = () => useQuoteStore(state => state.quote)
export const useCartQuoteActions = () => useQuoteStore(state => state.actions)
export const resetQuoteStore = () => useQuoteStore.setState({ quote: null })