'use client'
import { JSX, PropsWithChildren, ReactElement, ReactNode, useEffect } from "react"
import useMe from "../hooks/use-me"
import { useRouter } from "next/navigation"


export default function RequireLogin({ children, loadingElem: LoadingElem }: { children?: ReactNode, loadingElem: JSX.Element }) {
  const { data, isLoading } = useMe()
  const router = useRouter()
  const isAuthenticated = !!data?.data?.data
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login')
    }
  }, [isLoading, isAuthenticated, router])
  if (!isAuthenticated || isLoading) return LoadingElem
  return children
}