export type Education = {
  slug: string
  title: string
  org: string
  description: string
  /** ISO "YYYY-MM" or "YYYY-MM-DD" */
  startDate: string
  /** Absent means ongoing. */
  endDate?: string
}

// TODO replace placeholders with real education
const education: Education[] = [
  {
    slug: "edu-1",
    title: "Degree or course",
    org: "School",
    description: "A short description.",
    startDate: "2024-09",
  },
]

export function getEducation(): Education[] {
  return [...education].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getEducationEntry(slug: string): Education | undefined {
  return education.find((e) => e.slug === slug)
}
