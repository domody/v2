import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ProjectItem } from "@/components/project-item"
import { getProjects } from "@/lib/projects"
import { EntryItem } from "@/components/entry-item"
import { SectionSwitcher } from "@/components/section-switcher"
import { getEducation } from "@/lib/education"
import { getExperience } from "@/lib/experience"

export default function Page() {
  const birth = new Date("2007-02-06")
  const now = new Date()
  let years = now.getFullYear() - birth.getFullYear()
  const monthDiff = now.getMonth() - birth.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    years--
  }

  const projects = getProjects()
  const experience = getExperience()
  const education = getEducation()

  return (
    <>
      <div className="flex h-[calc(100svh-3.5rem)] p-6 pt-14">
        <div className="container mx-auto h-full">
          <div className="flex h-full max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
            <div>
              <h1 className="text-base font-medium">Dominic Ody</h1>
              <p>{years}, Developer.</p>
              <p>Let&apos;s see what we can build today.</p>
              <Button className="mt-2" render={<Link href="/contact" />}>
                Talk to me
              </Button>
            </div>
            <section className="z-10 flex min-h-0 flex-1 flex-col gap-4">
              <SectionSwitcher
                sections={[
                  {
                    id: "projects",
                    count: projects.length,
                    content: projects.map((project) => (
                      <ProjectItem key={project.slug} project={project} />
                    )),
                  },
                  {
                    id: "experience",
                    count: experience.length,
                    content: experience.map((e) => (
                      <EntryItem key={e.slug} entry={e} />
                    )),
                  },
                  {
                    id: "education",
                    count: education.length,
                    content: education.map((e) => (
                      <EntryItem key={e.slug} entry={e} />
                    )),
                  },
                ]}
              />
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
