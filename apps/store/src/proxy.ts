
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {

    const hasAccessToken = request.cookies.has("access_token");
    const hasRefreshToken = request.cookies.has("refresh_token");
    const hasAuthCookies = hasAccessToken || hasRefreshToken;
    const requestHeaders = new Headers(request.headers);

    requestHeaders.set(
        "x-has-auth-cookies",
        String(hasAuthCookies)
    )

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    })
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
