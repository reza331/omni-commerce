import { createElement, useRef, useState } from "react"
import { useIsDeleting } from "../stores/deleting-store"
import { useCartQuoteActions } from "../stores/quote-store"
import { purchaseApi } from "@/features/orders/services/orders.services"
import { isNormalizedError } from "@repo/shared"
import { toast } from "sonner"
import ErrorToast from "@/shared/components/toasts/error-toast"
import { useRouter } from "next/navigation"

export default function useQuotelogic() {
  const modalRef = useRef<HTMLDialogElement>(null)
  const [quoteLoading, setQuoteLoading] = useState(false)
  const { setQuote } = useCartQuoteActions()
  const isDeleting = useIsDeleting()
  const router = useRouter()
  const createQuote = async () => {
    if (quoteLoading) return
    try {
      setQuoteLoading(true)
      const { data } = await purchaseApi.createQuote()
      setQuote(data)
      if (modalRef.current) modalRef.current.showModal()
    } catch (error) {
      if (isNormalizedError(error)) {
        if (error.status === 422) {
          toast.custom(() => createElement(ErrorToast, { message: 'No item found in your cart!' }))
          router.replace('/')
        }
      }
      throw error
    } finally {
      setQuoteLoading(false)
    }
  }
  return { isDeleting, createQuote, quoteLoading, modalRef }
}
