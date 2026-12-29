import { createElement, useRef, useState } from "react"
import { useIsDeleting } from "../stores/deleting-store"
import { useCartQuoteActions } from "../stores/quote-store"
import { purchaseApi } from "@/features/orders/services/orders.services"
import { isNormalizedError } from "@repo/shared"
import { toast } from "sonner"
import ErrorToast from "@/shared/components/toasts/error-toast"
import { useRouter } from "next/navigation"
import { error } from "console"

export default function useQuotelogic() {
  const modalRef = useRef<HTMLDialogElement>(null)
  const [quoteLoading, setQuoteLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  const [emptyCartError, setEmptyCartError] = useState(false)
  const { setQuote } = useCartQuoteActions()
  const isDeleting = useIsDeleting()
  const router = useRouter()
  const createQuote = async () => {
    if (quoteLoading) return
    try {
      setIsError(false)
      setQuoteLoading(true)
      const { data } = await purchaseApi.createQuote()
      setQuote(data)
      if (modalRef.current) modalRef.current.showModal()
    } catch (error) {
      setIsError(true)
      if (isNormalizedError(error)) {
        if (error.status === 422 && error.code === 'VALIDATION_ERROR') {
          setEmptyCartError(true)
          router.replace('/')
          toast.custom(() => createElement(ErrorToast, {
            message: 'No item found in your cart!'
          }))
          setTimeout(() => {
            setEmptyCartError(false)
          }, 1500);
        }
      }
      return
    } finally {
      setQuoteLoading(false)
    }
  }
  return { isDeleting, createQuote, quoteLoading, modalRef, isError, emptyCartError }
}
