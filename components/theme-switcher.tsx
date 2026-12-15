"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const options = ["light", "dark", "system"]

// The terminal cursor is the toggle: solid = dark, hollow = light, half = system.
export function ThemeSwitcher() {
  // The stored theme is unknown on the server, so show "system" until hydrated.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const { theme, setTheme } = useTheme()
  const current = (mounted && theme) || "system"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Theme: ${current}`}
        className="-mr-2 flex size-8 cursor-pointer items-center justify-center rounded-md outline-none hover:bg-accent focus-visible:ring-1 focus-visible:ring-ring data-open:bg-accent"
      >
        <span
          aria-hidden
          className={cn(
            "block h-[17px] w-[9px] animate-[blink_1.1s_steps(1)_infinite] border-[1.5px] border-foreground motion-reduce:animate-none",
            current === "dark" && "bg-foreground",
            current === "system" &&
              "bg-linear-to-r from-transparent from-50% to-foreground to-50%"
          )}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-auto font-mono text-[13px]"
      >
        <DropdownMenuRadioGroup value={current} onValueChange={setTheme}>
          {options.map((o) => (
            <DropdownMenuRadioItem key={o} value={o} className="pr-6">
              {o}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
