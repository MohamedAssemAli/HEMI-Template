"use client"

import { Home, CalendarDays, Crown, User } from "lucide-react"
import { cn } from "@/lib/utils"

export type TabId = "home" | "bookings" | "membership" | "profile"

const tabs: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "membership", label: "Membership", icon: Crown },
  { id: "profile", label: "Profile", icon: User },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: TabId
  onChange: (id: TabId) => void
}) {
  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/85 px-3 pb-5 pt-2 backdrop-blur-xl"
    >
      <ul className="flex items-center justify-between">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={isActive ? "page" : undefined}
                className="flex w-full flex-col items-center gap-1 rounded-xl py-1.5 transition-colors"
              >
                <Icon
                  className={cn(
                    "size-[22px] transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                  strokeWidth={isActive ? 2.4 : 1.8}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium tracking-wide transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
