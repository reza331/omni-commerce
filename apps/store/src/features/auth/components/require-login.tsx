'use client'
import { PropsWithChildren, useEffect } from "react"
import useMe from "../hooks/use-me"
import { useRouter } from "next/navigation"


export default function RequireLogin({ children }: PropsWithChildren) {
  const { data, isLoading, error } = useMe()
  const router = useRouter()
  const isAuthenticated = !!data?.data?.data
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login')
    }
  }, [isLoading, isAuthenticated, router])
  if (isLoading || !isAuthenticated) return null
  return children
}