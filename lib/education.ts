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

const education: Education[] = [
  {
    slug: "a-levels",
    title: "A-Levels",
    org: "Bayside Comprehensive School",
    description:
      "Mathematics (A*), Computer Science (A*), Physics (A*), Further Mathematics (B)",
    startDate: "2023-09",
    endDate: "2025-06",
  },
  {
    slug: "uni",
    title: "BSc (Hons)",
    org: "University of Glasgow",
    description:
      "Bachelor of Science with Joint Honors in Computing Science & Mathematics. Currently 2nd Year, expected graduation June 2029.",
    startDate: "2025-09",
  },
]

export function getEducation(): Education[] {
  return [...education].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getEducationEntry(slug: string): Education | undefined {
  return education.find((e) => e.slug === slug)
}
