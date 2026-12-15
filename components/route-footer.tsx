"use client"

import { usePathname } from "next/navigation"
import { AsciiFooter } from "@/components/ascii-footer"

const base =
  "pointer-events-none absolute right-0 bottom-0 -z-10 bg-linear-to-t from-background from-5% to-transparent to-40% md:z-50"

export function RouteFooter({ routes }: { routes: string[] }) {
  const pathname = usePathname()
  const known = routes.includes(pathname.replace(/(.)\/$/, "$1"))

  return known ? (
    <AsciiFooter
      className={base}
      flip
      lightTint={0.45}
      glyphBackground="oklch(0.160 0 0)"
    />
  ) : (
    <AsciiFooter
      src="/ascii-404.json"
      maxHeight={210}
      className={`${base} opacity-50`}
      glyphBackground="oklch(0.160 0 0)"
    />
  )
}
