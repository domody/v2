import type { Metadata } from "next"

import { contact } from "@/lib/contact"

export const metadata: Metadata = { title: "Contact" }

export default function Page() {
  return (
    <>
      <div className="flex min-h-svh p-6 pt-14">
        <div className="container mx-auto">
          <div className="flex max-w-lg min-w-0 flex-col gap-4 text-sm leading-loose">
            <div className="flex flex-col items-start justify-start gap-2">
              <h1 className="text-base font-medium">Get in touch</h1>
              <p className="leading-normal">
                Open to both full-time and freelance work. I usually get back in
                touch within a day or two.
              </p>
            </div>
            <h2 className="font-mono font-medium">
              <span className="text-muted-foreground">$</span> cat ./contact
            </h2>
            <dl className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline font-mono font-medium">
              {contact.map(({ label, value, href }) => (
                <div key={label} className="contents">
                  <dt className="text-xs font-normal text-muted-foreground">
                    {label}
                  </dt>
                  <dd>
                    <a
                      href={href}
                      {...(href.startsWith("http") && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="underline underline-offset-4"
                    >
                      {value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p aria-hidden className="font-mono font-medium">
              <span className="text-muted-foreground">$</span>{" "}
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground" />
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
