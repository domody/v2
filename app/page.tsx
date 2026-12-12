import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ProjectItem } from "@/components/project-item"
import { getProjects } from "@/lib/projects"
import { AsciiFooter } from "@/components/ascii-footer"

export default function Page() {
  const birth = new Date("2007-02-06")
  const now = new Date()
  let years = now.getFullYear() - birth.getFullYear()
  const monthDiff = now.getMonth() - birth.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    years--
  }

  const projects = getProjects()

  return (
    <>
      <div className="flex min-h-svh p-6 pt-14">
        <div className="container mx-auto">
          <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
            <div>
              <h1 className="text-base font-medium">Dominic Ody</h1>
              <p>{years}, Developer.</p>
              <p>Let's see what we can build today.</p>
              <Button className="mt-2">Talk to me</Button>
            </div>
            <section className="z-10 flex flex-col gap-4">
              <h2 className="flex items-baseline gap-2.5 font-mono text-sm font-medium">
                <span>
                  <span className="text-muted-foreground">$</span> ls -t
                  ./projects
                </span>
                <span className="text-xs font-normal text-muted-foreground">
                  · {projects.length} {projects.length === 1 ? "item" : "items"}
                </span>
              </h2>
              <div className="flex w-full flex-col gap-4">
                {projects.map((project) => (
                  <ProjectItem key={project.slug} project={project} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      <AsciiFooter
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-50 bg-linear-to-t from-background from-5% to-transparent to-40%"
        flip
        glyphBackground="oklch(0.160 0 0)"
      />
    </>
  )
}
