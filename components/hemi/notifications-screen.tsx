"use client"

import { useState } from "react"
import {
  ChevronLeft,
  CalendarCheck,
  Crown,
  Gift,
  Headphones,
  BellOff,
  CheckCheck,
} from "lucide-react"
import { notifications as seed, type NotificationKind } from "@/lib/hemi-data"
import { cn } from "@/lib/utils"

const kindMeta: Record<NotificationKind, { icon: typeof Gift; label: string }> = {
  booking: { icon: CalendarCheck, label: "Booking" },
  membership: { icon: Crown, label: "Membership" },
  offer: { icon: Gift, label: "Offer" },
  support: { icon: Headphones, label: "Support" },
}

export function NotificationsScreen({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState(seed)
  const hasUnread = items.some((n) => n.unread)

  const markAll = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  const toggle = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between gap-3 px-5 pb-3 pt-14">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Back"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-card"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/80">
              Inbox
            </p>
            <h1 className="font-serif text-2xl font-semibold leading-tight">Notifications</h1>
          </div>
        </div>
        {hasUnread && (
          <button
            type="button"
            onClick={markAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-card px-3 py-1.5 text-xs font-semibold text-primary"
          >
            <CheckCheck className="size-3.5" /> Read all
          </button>
        )}
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <BellOff className="size-8 text-muted-foreground" />
            <p className="mt-3 font-serif text-xl font-semibold">All caught up</p>
            <p className="text-sm text-muted-foreground">You have no notifications.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {items.map((n) => {
              const { icon: Icon, label } = kindMeta[n.kind]
              return (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => toggle(n.id)}
                    className={cn(
                      "flex w-full gap-3 rounded-2xl border p-4 text-left transition-colors",
                      n.unread
                        ? "border-primary/30 bg-primary/[0.07]"
                        : "border-white/10 bg-card",
                    )}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10">
                      <Icon className="size-4 text-primary" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {label}
                        </p>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {n.time}
                        </span>
                      </div>
                      <p className="mt-0.5 flex items-center gap-2 text-sm font-semibold">
                        {n.title}
                        {n.unread && <span className="size-2 rounded-full bg-primary" />}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground text-pretty">
                        {n.body}
                      </p>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
