import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

import { stack, type StackId } from "@/lib/stack"

export type Project = {
  slug: string
  title: string
  description: string
  stack: StackId[]
  /** Full URL of the source repo; absent if private/none. */
  repo?: string
  /** ISO "YYYY-MM" or "YYYY-MM-DD" */
  startDate: string
  /** Absent means ongoing. */
  endDate?: string
}

const dir = path.join(process.cwd(), "content/projects")

// YAML parses an unquoted 2026-09-14 as a Date; quote dates in front matter.
const str = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v))

function read(slug: string): Project | undefined {
  const file = path.join(dir, `${slug}.mdx`)
  if (!fs.existsSync(file)) return undefined
  const { data } = matter(fs.readFileSync(file, "utf8"))
  const ids = (data.stack ?? []) as string[]
  const unknown = ids.filter((id) => !(id in stack))
  if (unknown.length) throw new Error(`${slug}.mdx: unknown stack id ${unknown}`)
  return {
    slug,
    title: data.title,
    description: data.description,
    stack: ids as StackId[],
    repo: data.repo,
    startDate: str(data.startDate),
    endDate: data.endDate ? str(data.endDate) : undefined,
  }
}

/** "https://github.com/a/b" -> "github.com/a/b" */
export const repoLabel = (url: string) => url.replace(/^https?:\/\//, "")

export function getProjects(): Project[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => read(f.slice(0, -4))!)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getProject(slug: string) {
  return read(slug)
}
