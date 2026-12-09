import { createFetchApi } from "@repo/shared";

const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? ''

export const api = createFetchApi(baseUrl)