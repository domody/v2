import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Markdown } from "@/components/markdown"
import { Badge } from "@/components/ui/badge"
import { getProject, getProjects } from "@/lib/projects"
import { stack } from "@/lib/stack"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getProject((await params).slug)
  return { title: found?.project.title }
}

export default async function Page({ params }: Props) {
  const found = getProject((await params).slug)
  if (!found) notFound()
  const { project, body } = found

  return (
    // body is overflow-hidden, so the page scrolls itself.
    <div className="h-[calc(100svh-3.5rem)] no-scrollbar overflow-y-auto p-6">
      <div className="container mx-auto">
        <article className="flex max-w-2xl min-w-0 flex-col gap-4 pb-64 text-sm leading-loose">
          <p className="font-mono font-medium">
            <span className="text-muted-foreground">$</span> cat projects/
            {project.slug}/README.md
          </p>
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-semibold tracking-tight">
              {project.title}
            </h1>
            <p className="text-base text-muted-foreground">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((id) => (
                <Badge
                  key={id}
                  variant="outline"
                  className="rounded-sm font-mono"
                >
                  {stack[id].name}
                </Badge>
              ))}
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {project.startDate.slice(0, 7)} &mdash;{" "}
              {project.endDate ? project.endDate.slice(0, 7) : "now"}
            </p>
          </header>
          <div className="border-t pt-2">
            <Markdown>{body}</Markdown>
          </div>
          <p aria-hidden className="font-mono font-medium">
            <span className="text-muted-foreground">$</span>{" "}
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground" />
          </p>
        </article>
      </div>
    </div>
  )
}
