import type { Metadata } from "next"

import { contact } from "@/lib/contact"

export const metadata: Metadata = { title: "Contact" }

export default function Page() {
  return (
    <div className="flex min-h-svh p-6 pt-14">
      <div className="container mx-auto">
        <div className="flex max-w-md min-w-0 flex-col gap-4 font-mono text-sm leading-loose font-medium">
          <h1>
            <span className="text-muted-foreground">$</span> cat ./contact
          </h1>
          <p className="font-sans font-normal">
            [YOUR LINE: what you are open to, and how soon you reply.]
          </p>
          <dl className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline">
            {contact.map(({ label, value, href }) => (
              <div key={label} className="contents">
                <dt className="text-xs font-normal text-muted-foreground">
                  {label}
                </dt>
                <dd>
                  <a href={href} className="underline underline-offset-4">
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p aria-hidden>
            <span className="text-muted-foreground">$</span>{" "}
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground" />
          </p>
        </div>
      </div>
    </div>
  )
}
