import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item"
import type { Education } from "@/lib/education"
import type { Experience } from "@/lib/experience"

export function EntryItem({ entry }: { entry: Experience | Education }) {
  const { title, org, description, startDate, endDate } = entry
  return (
    <Item className="-mx-3 w-auto font-mono">
      <ItemContent>
        <ItemHeader>
          <ItemTitle>
            {title} <span className="text-muted-foreground">@ {org}</span>
          </ItemTitle>
          <span className="text-[11px] text-muted-foreground">
            {startDate} &mdash; {endDate ?? "now"}
          </span>
        </ItemHeader>
        <ItemDescription className="font-sans">{description}</ItemDescription>
      </ItemContent>
    </Item>
  )
}
