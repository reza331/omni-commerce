'use client'
import { createElement, JSX, ReactNode, useEffect } from "react"
import useMe from "../hooks/use-me"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import ErrorToast from "@/shared/components/toasts/error-toast"


export default function RequireLogin({ children, loadingElem: LoadingElem }: { children?: ReactNode, loadingElem: JSX.Element }) {
  const { data, isLoading } = useMe()
  const router = useRouter()
  const isAuthenticated = !!data?.data?.data
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/')
      toast.custom(() => createElement(ErrorToast, { message: 'This page requires login! Please login first!' }))
    }
  }, [isLoading, isAuthenticated, router])
  if (!isAuthenticated || isLoading) return LoadingElem
  return children
}