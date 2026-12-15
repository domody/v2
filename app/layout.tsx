import { Geist_Mono, Inter } from "next/font/google"

import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/navbar"
import { RouteFooter } from "@/components/route-footer"
import { getProjects } from "@/lib/projects"

const description =
  "I'm Dominic, a developer and Computing Science & Maths student at Glasgow. I build sites and tools with Next.js and Laravel."

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")
  ),
  title: { default: "Dominic Ody", template: "%s | Dominic Ody" },
  description,
  openGraph: { title: "Dominic Ody", description, type: "website" },
  twitter: { card: "summary", title: "Dominic Ody", description },
}

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="overflow-hidden pt-14">
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
        <RouteFooter
          routes={[
            "/",
            "/contact",
            ...getProjects().map((p) => `/projects/${p.slug}`),
          ]}
        />
      </body>
    </html>
  )
}
