"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

// Collapsible MDX section: <Section title="...">markdown</Section>. Client component so the
// trigger's render function never crosses the server boundary.
export function Section({
  title,
  defaultOpen = true,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger
        render={(props) => (
          <h2 className="mt-10 mb-3 text-lg font-semibold">
            <button
              {...props}
              className="group flex w-full cursor-pointer items-baseline text-left"
            />
          </h2>
        )}
      >
        <span
          aria-hidden
          className="mr-2 font-mono font-normal text-muted-foreground"
        >
          ##
        </span>
        {title}
        <span
          aria-hidden
          className="ml-auto pl-2 font-mono text-xs font-normal text-muted-foreground"
        >
          <span className="group-data-open:hidden">[+]</span>
          <span className="hidden group-data-open:inline">[-]</span>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent hiddenUntilFound>{children}</CollapsibleContent>
    </Collapsible>
  )
}
