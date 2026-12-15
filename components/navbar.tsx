"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ThemeSwitcher } from "@/components/theme-switcher"
import { cn } from "@/lib/utils"

const links = [
  // The prompt already links home, so on phones the link is dropped to make room.
  { href: "/", label: "home", hideOnMobile: true },
  { href: "/contact", label: "contact" },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 h-14 w-screen border-b bg-background px-6"
    >
      <div className="container mx-auto flex h-full items-center justify-between gap-4 font-mono text-sm font-medium">
        <Link href="/" className="block min-w-0 flex-1 truncate">
          <span className="hidden text-muted-foreground sm:inline">
            dominic@web
          </span>
          <span className="hidden sm:inline">:</span>~
          {pathname === "/" ? "" : pathname}
          <span className="text-muted-foreground">&nbsp;$</span>
        </Link>
        <div className="flex items-center gap-4">
          {links.map(({ href, label, hideOnMobile }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "text-muted-foreground hover:text-foreground",
                hideOnMobile && "hidden sm:inline",
                pathname === href &&
                  "text-foreground underline underline-offset-6"
              )}
            >
              {label}
            </Link>
          ))}
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  )
}
