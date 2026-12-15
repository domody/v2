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

const experience: Experience[] = [
  {
    slug: "piranha-designs",
    title: "Junior PHP Developer",
    org: "Piranha Designs",
    description:
      "Built and deployed 7 websites for the Government of Gibraltar across 5 of its departments, taking full lead on 2 of these.",
    startDate: "2026-06",
  },
  {
    slug: "piranha-internship",
    title: "Web Development Intern",
    org: "Piranha Designs",
    description:
      "Contributed to a production Laravel site alongside a multi-developer team, adopting the framework and MVC workflow.",
    startDate: "2024-07",
    endDate: "2024-08",
  },
]

export function getExperience(): Experience[] {
  return [...experience].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

export function getExperienceEntry(slug: string): Experience | undefined {
  return experience.find((e) => e.slug === slug)
}
