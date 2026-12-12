import { ProjectItemLs } from "@/components/project-item-ls"
import type { Project } from "@/lib/projects"

export function ProjectItem({ project }: { project: Project }) {
  return <ProjectItemLs project={project} />
}
