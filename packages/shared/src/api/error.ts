import axios from 'axios'

export interface NormalizedError {
    status?: number | null,
    code?: string | null,
    message: string
}

export class HttpError extends Error {
    constructor(message: string, status: number, code: string) {
        super(message)
        this.status = status
        this.code = code
    }
    status: number
    code: string
}

export class NetworkError extends Error {
    constructor(message = "Unable to connect to the server!") {
        super(message)
        this.name = 'NetworkError'
    }
}

export const normalizeError = (error: unknown): NormalizedError => {


    if (axios.isAxiosError(error)) {
        const data = error.response?.data
        return {
            message: data?.error?.message ?? error.message,
            code: data?.error?.code ?? error.code ?? null,
            status: error.response?.status ?? null
        }
    }


    if (error instanceof HttpError) {
        return {
            message: error.message,
            code: error.code,
            status: error.status
        }
    }

    if (error instanceof NetworkError) {
        return {
            message: error.message,
            code: 'NETWORK_ERROR',
            status: 502
        }
    }

    if (error instanceof Error) {
        return {
            message: error.message,
            code: null,
            status: null
        }
    }

    return {
        message: 'Unknown error',
        code: null,
        status: null
    }

}

