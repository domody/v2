import type { Project } from "@/lib/projects"
import { stack } from "@/lib/stack"

const fmt = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

const formatDate = (iso: string) => fmt.format(new Date(iso))

export function ProjectItem({ project }: { project: Project }) {
  const { title, description, stack: ids, startDate, endDate } = project
  return (
    <article>
      <h3 className="font-medium">{title}</h3>
      <p className="text-muted-foreground">
        {formatDate(startDate)} – {endDate ? formatDate(endDate) : "Present"}
      </p>
      <p>{description}</p>
      <p className="text-muted-foreground">
        {ids.map((id) => stack[id].name).join(" · ")}
      </p>
    </article>
  )
}
