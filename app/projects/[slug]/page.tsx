import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { Badge } from "@/components/ui/badge"
import { getProject, getProjects, repoLabel } from "@/lib/projects"
import { stack } from "@/lib/stack"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getProject((await params).slug)
  return { title: found?.title }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const { default: Body } = await import(`@/content/projects/${slug}.mdx`)

  return (
    // body is overflow-hidden, so the page scrolls itself.
    <div className="no-scrollbar h-[calc(100svh-3.5rem)] overflow-y-auto p-6">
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
            {project.repo && (
              <p className="flex flex-col font-mono text-xs leading-relaxed">
                <span className="text-muted-foreground">
                  $ git remote get-url origin
                </span>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-fit items-center gap-1 underline-offset-4 hover:underline"
                >
                  {repoLabel(project.repo)}
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={12}
                    strokeWidth={2}
                  />
                </a>
              </p>
            )}
          </header>
          <div className="-mx-2 rounded-b-lg border-t bg-background/50 p-2 pt-4">
            <Body />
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
