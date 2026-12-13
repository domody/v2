import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

import { stack, type StackId } from "@/lib/stack"

export type Project = {
  slug: string
  title: string
  description: string
  stack: StackId[]
  /** ISO "YYYY-MM" or "YYYY-MM-DD" */
  startDate: string
  /** Absent means ongoing. */
  endDate?: string
}

const dir = path.join(process.cwd(), "content/projects")

// YAML parses an unquoted 2026-09-14 as a Date; quote dates in front matter.
const str = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v))

function read(slug: string): { project: Project; body: string } | undefined {
  const file = path.join(dir, `${slug}.md`)
  if (!fs.existsSync(file)) return undefined
  const { data, content } = matter(fs.readFileSync(file, "utf8"))
  const ids = (data.stack ?? []) as string[]
  const unknown = ids.filter((id) => !(id in stack))
  if (unknown.length) throw new Error(`${slug}.md: unknown stack id ${unknown}`)
  return {
    body: content,
    project: {
      slug,
      title: data.title,
      description: data.description,
      stack: ids as StackId[],
      startDate: str(data.startDate),
      endDate: data.endDate ? str(data.endDate) : undefined,
    },
  }
}

export function getProjects(): Project[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => read(f.slice(0, -3))!.project)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getProject(slug: string) {
  return read(slug)
}
