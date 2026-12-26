import { refreshOnce } from "@/utils/utils"
import { HttpError, NetworkError, normalizeError } from "@repo/shared"
import { NextRequest, NextResponse } from "next/server"

const baseUrl = process.env.API_URL

const apiRequest = async (request: NextRequest, url: string, headers: Headers, body?: ArrayBuffer) => {
    try {
        return await fetch(url, {
            method: request.method,
            headers,
            body,
            cache: 'no-store',
            redirect: 'manual',
            signal: request.signal
        })
    } catch (error) {
        if (error instanceof TypeError) {
            throw new NetworkError('Unable to connect to server')
        }
        throw error
    }
}

const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:3003',
]

function corsHeaders(origin: string | null) {
    const headers = new Headers()
    if (origin && allowedOrigins.includes(origin)) {
        headers.set('Access-Control-Allow-Origin', origin)
        headers.set('Access-Control-Allow-Credentials', 'true')
        headers.set('Vary', 'Origin')
    }
    return headers
}

async function handler(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
    let refreshedCookies: string[] = []
    try {
        // check origins
        // const origin = request.headers.get('origin')
        // if (!origin || !allowedOrigins.includes(origin)) {
        //     return NextResponse.json(
        //         { message: 'Origin not allowed' },
        //         { status: 403 }
        //     )
        // }
        // url formating
        if (!baseUrl) throw new Error('Api url not found')
        const { path } = await context.params
        const endpoint = path.join('/')
        const searchParams = request.nextUrl.searchParams.toString()
        const url = `${baseUrl}/${endpoint}${searchParams ? `?${searchParams}` : ''}`
        // headers deleting
        const headers = new Headers(request.headers)
        headers.delete('host')
        headers.delete('connection')
        headers.delete('content-length')
        headers.delete('cookie')
        headers.delete('Authorization')
        // cookie token
        const accessToken = request.cookies.get('access_token')?.value
        if (accessToken) {
            headers.set('Authorization', `Bearer ${accessToken}`)
        }
        // define req boyd 
        const body = !['GET', 'HEAD'].includes(request.method) ? await request.arrayBuffer() : undefined
        // define response from api
        // try connecting
        let res = await apiRequest(request, url, headers, body)
        // 401 refresh
        if (res.status === 401) {
            const result = await refreshOnce(request)
            if (result && result.accessToken) {
                refreshedCookies = result.cookies
                headers.set('Authorization', `Bearer ${result.accessToken}`)
                res = await apiRequest(request, url, headers, body)
            }
        }
        // http errors 
        if (!res.ok) {
            let data: any
            try {
                data = await res.json()
            } catch {
                data = null
            }
            throw new HttpError(data?.error?.message ?? `Failed with ${res.status} status`, res.status, data?.error?.code ?? `HTTP_ERROR_${res.status}`)
        }
        // api headers
        const responseHeaders = new Headers(res.headers)
        responseHeaders.delete('connection')
        responseHeaders.delete('transfer-encoding')
        // returning response
        const response = new Response(res.body, {
            status: res.status,
            headers: new Headers([
                ...corsHeaders(request.headers.get('origin')),
                ...responseHeaders,
            ])
        })
        refreshedCookies.forEach(cookie => {
            response.headers.append('set-cookie', cookie)
        })
        return response
    } catch (error) {
        const normalError = normalizeError(error)
        const response = Response.json(normalError, {
            status: normalError.status ?? 500,
            headers: corsHeaders(request.headers.get('origin'))
        })
        refreshedCookies.forEach(cookie => {
            response.headers.append('set-cookie', cookie)
        })
        return response
    }
}

export async function OPTIONS(request: NextRequest) {
    const origin = request.headers.get('origin')
    const headers = corsHeaders(origin)
    if (!origin || !allowedOrigins.includes(origin)) {
        return new Response(null, { status: 403 })
    }
    headers.set('Access-Control-Allow-Methods', 'GET , POST , PATCH , PUT , DELETE , OPTIONS')
    headers.set('Access-Control-Allow-Headers', 'Content-Type,If-Match,Idempotency-Key')
    return new Response(null, {
        status: 204,
        headers
    })
}

export const GET = handler
export const POST = handler
export const PATCH = handler
export const PUT = handler
export const DELETE = handler
