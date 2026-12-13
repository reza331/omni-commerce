import z from "zod"

export const normalizedErrorSchema = z.object({
    status: z.number().optional(),
    code: z.string().optional(),
    message: z.string()
})

export type NormalizedError = z.infer<typeof normalizedErrorSchema>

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
            code: undefined,
            status: undefined
        }
    }

    return {
        message: 'Unknown error',
        code: undefined,
        status: undefined
    }

}

export const isNormalizedError = (error: unknown): error is NormalizedError => {
    return normalizedErrorSchema.safeParse(error).success
}

