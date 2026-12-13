import ReactMarkdown, { type Components } from "react-markdown"

const heading = (marker: string, cls: string) =>
  function Heading({ children }: { children?: React.ReactNode }) {
    return (
      <h2 className={cls}>
        <span
          aria-hidden
          className="mr-2 font-mono font-normal text-muted-foreground"
        >
          {marker}
        </span>
        {children}
      </h2>
    )
  }

const components: Components = {
  h1: heading("#", "mt-10 mb-3 text-xl font-semibold"),
  h2: heading("##", "mt-10 mb-3 text-lg font-semibold"),
  h3: heading("###", "mt-8 mb-2 text-base font-semibold"),
  p: (p) => <p className="mb-4" {...p} />,
  a: ({ href, ...p }) => (
    <a
      href={href}
      {...(/^(https?:)?\/\//.test(href ?? "") && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      className="underline underline-offset-4 hover:text-muted-foreground"
      {...p}
    />
  ),
  ul: (p) => <ul className="mb-4 list-disc pl-5" {...p} />,
  ol: (p) => <ol className="mb-4 list-decimal pl-5" {...p} />,
  blockquote: (p) => (
    <blockquote className="mb-4 border-l-2 pl-4 text-muted-foreground" {...p} />
  ),
  pre: (p) => (
    <pre
      className="mb-4 overflow-x-auto rounded-lg border p-4 font-mono text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0"
      {...p}
    />
  ),
  code: (p) => (
    <code
      className="rounded bg-muted px-1 py-0.5 font-mono text-[0.875em]"
      {...p}
    />
  ),
  hr: () => <hr className="my-8" />,
  img: ({ alt, ...p }) => (
    <figure className="mb-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} className="w-full rounded-lg border" {...p} />
      {alt && (
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
          {alt}
        </figcaption>
      )}
    </figure>
  ),
}

export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>
}
