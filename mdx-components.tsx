import { isValidElement, type ReactElement } from "react"
import type { MDXComponents } from "mdx/types"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
} from "@/components/ui/code-block"
import { Section } from "@/components/section"
import { Separator } from "@/components/ui/separator"
import { highlightCode } from "@/lib/highlighter"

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

// MDX renders a fence as <pre><code class="language-x">text</code></pre>.
async function Pre({ children }: { children?: React.ReactNode }) {
  const { className, children: text } = (
    children as ReactElement<{
      className?: string
      children?: string
    }>
  ).props
  const code = String(text ?? "").replace(/\n$/, "")
  const lang = /language-(\S+)/.exec(className ?? "")?.[1]
  const lines = (lang && (await highlightCode(code, lang))) || code.split("\n")

  return (
    <CodeBlock className="mb-4">
      <CodeBlockActions>
        <CodeBlockCopyButton value={code} />
      </CodeBlockActions>
      <CodeBlockContent>
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

function Img({ alt, ...p }: React.ComponentProps<"img">) {
  return (
    <figure className="mb-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={alt}
        className="w-full rounded-lg border bg-background"
        {...p}
      />
      {alt && (
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
          {alt}
        </figcaption>
      )}
    </figure>
  )
}

const components: MDXComponents = {
  h1: heading("#", "mt-10 mb-3 text-xl font-semibold"),
  h2: heading("##", "mt-10 mb-3 text-lg font-semibold"),
  h3: heading("###", "mt-8 mb-2 text-base font-semibold"),
  // <figure> can't sit inside <p>, so a paragraph holding only an image drops its wrapper.
  p: ({ children, ...p }) =>
    isValidElement(children) && children.type === Img ? (
      children
    ) : (
      <p className="mb-4" {...p}>
        {children}
      </p>
    ),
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
  pre: Pre,
  code: (p) => (
    <code
      className="rounded bg-muted px-1 py-0.5 font-mono text-[0.875em] in-data-[slot=code-block]:bg-transparent in-data-[slot=code-block]:p-0"
      {...p}
    />
  ),
  hr: () => <Separator className="my-8" />,
  img: Img,
  Section,
}

export function useMDXComponents(): MDXComponents {
  return components
}
