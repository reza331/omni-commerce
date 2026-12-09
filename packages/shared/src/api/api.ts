import { HttpError, NetworkError, normalizeError } from "./error"

export const createFetchApi = (baseUrl: string) => {
    const request = async (endPoint: string, options?: RequestInit) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000))
            return await fetch(`${baseUrl}${endPoint}`, {
                ...options,
                credentials: 'include',
            })
        } catch (error) {
            if (error instanceof TypeError) {
                throw new NetworkError()
            }
            throw error
        }
    }
    const apiClient = async <T>(endPoint: string, options?: RequestInit) => {
        try {
            if (!baseUrl) throw new Error('baseUrl is not defined')
            let res = await request(endPoint, options)
            const data = res.status !== 204 &&
                res.headers.get('content-type')?.includes('json')
                ? await res.json()
                : null
            if (!res.ok) {
                throw new HttpError(data?.message ?? `Failed with ${res.status} status`, res.status, data?.error?.code ?? `HTTP_ERROR_${res.status}`)
            }
            return { data: data as T | null }
        } catch (error) {
            const normalizedError = normalizeError(error)
            throw normalizedError
        }
    }
    return apiClient
}
