export type Experience = {
  slug: string
  title: string
  org: string
  description: string
  /** ISO "YYYY-MM" or "YYYY-MM-DD" */
  startDate: string
  /** Absent means ongoing. */
  endDate?: string
}

// TODO replace placeholders with real experience
const experience: Experience[] = [
  {
    slug: "role-1",
    title: "Role title",
    org: "Company",
    description: "A short description of the role.",
    startDate: "2025-06",
  },
  {
    slug: "role-2",
    title: "Role title",
    org: "Company",
    description: "A short description of the role.",
    startDate: "2024-01",
    endDate: "2025-05",
  },
]

export function getExperience(): Experience[] {
  return [...experience].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getExperienceEntry(slug: string): Experience | undefined {
  return experience.find((e) => e.slug === slug)
}
