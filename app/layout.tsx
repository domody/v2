import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/navbar"
import { RouteFooter } from "@/components/route-footer"
import { getProjects } from "@/lib/projects"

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
