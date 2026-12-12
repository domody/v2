import Link from "next/link"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item"
import type { Project } from "@/lib/projects"

export function ProjectItemLs({ project }: { project: Project }) {
  const { slug, title, description, stack: ids, startDate, endDate } = project
  return (
    <Item
      // shortcut: /projects/[slug] has no route yet, so this 404s until the .md pages exist.
      render={<Link href={`/projects/${slug}`} />}
      className="-mx-3 w-auto bg-background/50 font-mono"
    >
      <ItemContent>
        <ItemHeader>
          <ItemTitle className="group-hover/item:underline">{title}</ItemTitle>
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span
              aria-hidden
              className={
                endDate
                  ? "size-1.5 rounded-full bg-muted-foreground/50"
                  : "size-1.5 animate-pulse rounded-full bg-green-400"
              }
            />
            {startDate.slice(0, 7)} &mdash;{" "}
            {endDate ? endDate.slice(0, 7) : "now"}
          </span>
        </ItemHeader>
        <ItemDescription className="font-sans">{description}</ItemDescription>
        <div className="text-[11px] text-muted-foreground transition-colors duration-200 group-hover/item:text-foreground/85">
          {ids.join(" · ")}
        </div>
      </ItemContent>
    </Item>
  )
}
