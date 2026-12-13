"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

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
    </>
  )
}
