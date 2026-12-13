import { NextRequest } from "next/server"

export const refresh = async (request: NextRequest) => {
    try {
        const res = await fetch(
            new URL('/api/auth/refresh', request.url),
            {
                method: 'POST',
                headers: {
                    cookie: request.headers.get('cookie') ?? ''
                },
                cache: 'no-store'
            }
        )
        if (!res.ok) return null
        const data = await res.json()
        return {
            accessToken: data?.data?.accessToken,
            cookies: res.headers.getSetCookie()
        }
    } catch {
        return null
    }
}

const refreshPromises = new Map<string, Promise<{ accessToken: string, cookies: string[] } | null>>()

export const refreshOnce = (request: NextRequest) => {
    const refreshToken = request.cookies.get('refresh_token')?.value
    if (!refreshToken) return Promise.resolve(null)
    const existingPromise = refreshPromises.get(refreshToken)
    if (existingPromise) return existingPromise
    const promise = refresh(request)
    refreshPromises.set(refreshToken, promise)
    promise.then(result => {
        if (!result) {
            refreshPromises.delete(refreshToken)
            return
        }
        setTimeout(() => {
            if (refreshPromises.get(refreshToken) === promise) {
                refreshPromises.delete(refreshToken)
            }
        }, 5000)
    }).catch(() => {
        refreshPromises.delete(refreshToken)
    })
    return promise
}