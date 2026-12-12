import type { StackId } from "@/lib/stack"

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

// shortcut: data is typed TS, so stack ids are only checked at compile time; validate at runtime if this moves to MDX/CMS.
// TODO replace placeholders with real projects
const projects: Project[] = [
  {
    slug: "v2",
    title: "v2",
    description: "A short description of the second project.",
    stack: ["nextjs", "react", "typescript", "tailwind"],
    startDate: "2026-12",
  },
  {
    slug: "tessera-cms",
    title: "Tessera CMS",
    description: "A short description of the first project.",
    stack: [
      "laravel",
      "php",
      "react",
      "inertia",
      "postgresql",
      "tailwind",
      "hosting",
    ],
    startDate: "2026-09",
  },
  {
    slug: "santai-gg",
    title: "santai.gg",
    description: "A short description of the second project.",
    stack: ["laravel", "php", "tailwind", "hosting"],
    startDate: "2025-01",
    endDate: "2025-03",
  },
]

export function getProjects(): Project[] {
  return [...projects].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
