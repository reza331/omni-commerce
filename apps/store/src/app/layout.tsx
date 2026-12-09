import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import '@/styles/globals.css'
import { ThemeProvider } from "next-themes";
import Navbar from "@/shared/components/navbar/navbar";
import Providers from "./providers";
import MeLayout from "@/features/auth/components/me-layout";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omni Commerce",
  description: "Omni Commerce project",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-dvh bg-base-300">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          themes={['dark', 'light']}
        >
          <Providers>
            <MeLayout>
              <Navbar />
              <Toaster
                position="top-left"
                expand={false}
                richColors
                closeButton
                duration={3000}
              />
              {children}
            </MeLayout>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
