"use client"

import { useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Section = { id: string; count: number; content: ReactNode }

// Lists are rendered on the server and passed in; this only owns which one is shown.
export function SectionSwitcher({ sections }: { sections: Section[] }) {
  const [id, setId] = useState(sections[0].id)
  const current = sections.find((s) => s.id === id) ?? sections[0]

  return (
    <>
      <h2 className="flex items-baseline justify-between gap-2.5 font-mono text-sm font-medium">
        <span>
          <span className="text-muted-foreground">$</span> ls -t{" "}
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Switch section"
              className="-ml-1.5 inline-flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-px outline-none hover:bg-accent focus-visible:ring-1 focus-visible:ring-ring data-open:bg-accent"
            >
              ./{current.id}
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                strokeWidth={2}
                className="size-3 text-muted-foreground"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-auto font-mono text-[13px]">
              <DropdownMenuRadioGroup value={id} onValueChange={setId}>
                {sections.map((s) => (
                  <DropdownMenuRadioItem
                    key={s.id}
                    value={s.id}
                    className="gap-6"
                  >
                    ./{s.id}
                    <DropdownMenuShortcut className="tracking-normal tabular-nums">
                      {s.count}
                    </DropdownMenuShortcut>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </span>
        <span className="text-xs font-normal text-muted-foreground">
          {current.count} {current.count === 1 ? "item" : "items"}
        </span>
      </h2>
      <div className="no-scrollbar -mx-3 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 pb-64">
        {current.content}
      </div>
    </>
  )
}
