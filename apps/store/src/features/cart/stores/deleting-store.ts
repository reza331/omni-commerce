import { CheckoutQuoteResponse } from "@repo/shared";
import { create } from "zustand";

interface DeletingStore {
    isDeleting: boolean,
    actions: {
        setDeleting: (isDeleting: boolean) => void
    }
}

const useQuoteStore = create<DeletingStore>((set) => ({
    isDeleting: false,
    actions: {
        setDeleting: (value) => set(() => ({ isDeleting: value }))
    }
}))

export const useIsDeleting = () => useQuoteStore(state => state.isDeleting)
export const useIsDeletingActions = () => useQuoteStore(state => state.actions)