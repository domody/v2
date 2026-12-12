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

  return (
    <>
      <div className="flex min-h-svh p-6">
        <div className="container mx-auto">
          <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
            <div>
              <h1 className="text-base font-medium">Dominic Ody</h1>
              <p>{years}, Developer.</p>
              <p>Let's see what we can build today.</p>
              <Button className="mt-2">Talk to me</Button>
            </div>
            <section className="flex flex-col gap-4">
              <h2 className="font-medium">Projects</h2>
              {getProjects().map((project) => (
                <ProjectItem key={project.slug} project={project} />
              ))}
            </section>
          </div>
        </div>
      </div>
      <AsciiFooter
        className="absolute right-0 bottom-0 left-0"
        background="#00000000"
        flip
      />
    </>
  )
}
