import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '@/styles/globals.css'
import { ThemeProvider } from "next-themes";
import Navbar from "@/shared/components/navbar/navbar";
import Providers from "./providers";
import AuthSync from "@/features/auth/components/auth-sync";
import { Toaster } from "sonner";
import { headers } from "next/headers";
import { ReactNode, Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Omni Commerce",
  description: "Omni Commerce project",
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      lang="en"
    >
      <body className="min-h-dvh bg-base-300">
        <Suspense>
          <Content children={children} />
        </Suspense>
      </body>
    </html>
  )
}

async function Content({ children }: { children?: ReactNode }) {
  const requestHeaders = await headers();
  const hasAuthCookies = requestHeaders.get("x-has-auth-cookies") === "true";
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="light"
      themes={['dark', 'light']}
    >
      <Providers hasAuthCookies={hasAuthCookies}>
        <AuthSync>
          <Navbar />
          <Toaster
            position="top-left"
            expand={false}
            richColors
            closeButton
            duration={3000}
          />
          {children}
        </AuthSync>
      </Providers>
    </ThemeProvider>
  )
}
