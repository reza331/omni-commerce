import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function useFilterLogic() {

  const searchParams = useSearchParams()
  const [intracted, setIntracted] = useState(false)
  const [search, setSearh] = useState(() => searchParams.get('q') ?? '')

  const clearFilters = () => {
    setSearh('')
    setIntracted(false)
    window.history.pushState(null, '', '/')
  }

  useEffect(() => {
    setSearh(searchParams.get('q') ?? '')
    setIntracted(false)
  }, [searchParams])

  useEffect(() => {
    if (!intracted) return
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())
      params.set('q', search)
      if (!search) params.delete('q')
      const query = params.toString()
      window.history.pushState(null, '', query ? `?${query}` : window.location.pathname)
    }, 400)
    return () => clearTimeout(timer)
  }, [intracted, search, searchParams])

  return { search, setSearh, setIntracted, clearFilters }

}
