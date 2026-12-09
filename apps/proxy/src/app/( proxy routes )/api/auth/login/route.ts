import { HttpError, NetworkError, normalizeError } from "@repo/shared";
import { NextRequest, NextResponse } from "next/server";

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

export async function POST(request: NextRequest) {
    try {

        // const origin = request.headers.get('origin')
        // if (!origin || !allowedOrigins.includes(origin)) {
        //     return NextResponse.json(
        //         { message: 'Origin not allowed' },
        //         { status: 403 }
        //     )
        // }

        // read body
        const body = await request.json()
        // define res 
        let res
        // try connecting
        try {
            res = await fetch(`${process.env.API_URL}/auth/login`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: {
                    'Content-Type': 'application/json',
                },
                signal:request.signal
            })
        } catch (error) {
            if (error instanceof TypeError) {
                throw new NetworkError('Unable to connect to server')
            }
            throw error
        }
        // set data
        let data = await res.json()
        // http erros
        if (!res.ok) throw new HttpError(data?.error?.message ?? `Failed with ${res.status} status`, res.status, `HTTP_ERROR_${res.status}`)
        // tokens & user
        const user = data?.data?.user
        const accessToken = data?.data?.accessToken
        const refreshToken = data?.data?.refreshToken
        if (!accessToken || !refreshToken || !user) {
            throw new Error('Invalid authentication response')
        }
        // creating response
        const response = NextResponse.json(user, {
            headers: corsHeaders(request.headers.get('origin'))
        })
        // set tokens
        response.cookies.set('access_token', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 15 * 60,
        })
        response.cookies.set('refresh_token', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        })
        return response
    } catch (error) {
        const normalError = normalizeError(error)
        return Response.json(normalError, {
            status: normalError.status ?? 500,
            headers: corsHeaders(request.headers.get('origin'))
        })
    }
}

export async function OPTIONS(request: NextRequest) {
    const origin = request.headers.get('origin')
    const headers = corsHeaders(origin)
    if (!origin || !allowedOrigins.includes(origin)) {
        return new Response(null, { status: 403 })
    }
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS')
    headers.set('Access-Control-Allow-Headers', 'Content-Type')
    return new Response(null, {
        status: 204,
        headers
    })
}

