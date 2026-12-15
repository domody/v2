import { Fragment } from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon } from "@hugeicons/core-free-icons"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item"
import type { Project } from "@/lib/projects"

export function ProjectItemLs({ project }: { project: Project }) {
  const {
    slug,
    title,
    description,
    stack: ids,
    startDate,
    endDate,
    repo,
  } = project
  return (
    // Stretched title link keeps the whole card clickable while the repo icon stays a valid, separate link.
    <Item className="relative -mx-3 w-auto bg-background/50 font-mono hover:bg-muted">
      <ItemContent>
        <ItemHeader>
          <ItemTitle className="group-hover/item:underline">
            <Link
              href={`/projects/${slug}`}
              className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
            >
              {title}
            </Link>
          </ItemTitle>
          <span className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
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
            {repo && (
              // p-4/-m-4 grows the hit area to ~44px without moving the icon.
              <a
                href={repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} on GitHub`}
                className="relative z-10 -m-4 p-4 transition-colors hover:text-foreground"
              >
                <HugeiconsIcon icon={GithubIcon} size={12} strokeWidth={2} />
              </a>
            )}
          </span>
        </ItemHeader>
        <ItemDescription className="font-sans">{description}</ItemDescription>
        <div className="text-[11px] text-muted-foreground transition-colors duration-200 group-hover/item:text-foreground/85">
          {ids.map((id, i) => (
            <Fragment key={id}>
              {i > 0 && <> &middot; </>}
              {id}
            </Fragment>
          ))}
        </div>
      </ItemContent>
    </Item>
  )
}
