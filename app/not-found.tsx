"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AsciiFooter } from "@/components/ascii-footer"

export default function NotFound() {
  const pathname = usePathname()

  return (
    <>
      <div className="flex min-h-svh p-6 pt-14">
        <div className="container mx-auto">
          <div className="flex max-w-md min-w-0 flex-col gap-2 font-mono text-sm leading-loose font-medium">
            <p>
              <span className="text-muted-foreground">$</span> cd {pathname}
            </p>
            <h1 className="font-medium text-destructive">
              bash: cd: {pathname}: No such file or directory
            </h1>
            <p className="mt-2">
              <span className="text-muted-foreground">$</span> ls ./
            </p>
            <div className="flex gap-6">
              <Link href="/" className="hover:underline">
                projects/
              </Link>
              <Link href="/contact" className="hover:underline">
                contact/
              </Link>
            </div>
            <p className="mt-2">
              <span className="text-muted-foreground">$</span>{" "}
              <Link href="/" className="hover:underline">
                cd ~
              </Link>
            </p>
          </div>
        </div>
      </div>
      <AsciiFooter
        src="/ascii-404.json"
        maxHeight={210}
        className="pointer-events-none absolute right-0 bottom-0 -z-10 bg-linear-to-t from-background from-5% to-transparent to-40% opacity-50 md:z-50"
        glyphBackground="oklch(0.160 0 0)"
      />
    </>
  )
}
