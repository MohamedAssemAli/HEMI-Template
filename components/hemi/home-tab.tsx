"use client"

import Image from "next/image"
import { Bell, MapPin, ChevronRight, Clock, Coffee, ScanLine, Check } from "lucide-react"
import { useState } from "react"
import { member, nextSession, pastHaircuts, beverages } from "@/lib/hemi-data"
import { QrCode } from "./qr-code"
import { GoldBadge, SectionLabel } from "./primitives"
import { useAppNav } from "./app-nav"

export function HomeTab() {
  const { openNotifications, unreadCount } = useAppNav()
  const [checkedIn, setCheckedIn] = useState(false)
  const [orderedId, setOrderedId] = useState<string | null>(null)
  const hours = Math.floor(nextSession.countdownMinutes / 60)
  const mins = nextSession.countdownMinutes % 60

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-14">
        <div className="flex items-center gap-3">
          <Image
            src={member.avatar || "/placeholder.svg"}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full border border-primary/40 object-cover"
          />
          <div>
            <p className="text-xs text-muted-foreground">Welcome back</p>
            <p className="font-serif text-lg font-semibold leading-tight">{member.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <GoldBadge>Active Member</GoldBadge>
          <button
            type="button"
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            onClick={openNotifications}
            className="relative grid size-9 place-items-center rounded-full border border-white/10 bg-card"
          >
            <Bell className="size-[18px] text-foreground" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* QR Check-in widget */}
      <section className="px-5 pt-6">
        <div className="overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-b from-primary/10 to-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/80">
                Kiosk Check-In
              </p>
              <p className="font-serif text-xl font-semibold">Your Dynamic Pass</p>
            </div>
            <span className="rounded-full border border-white/10 bg-background/50 px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
              #{member.memberId}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="w-28 shrink-0">
              <QrCode />
            </div>
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Encrypted &amp; rotating. Tap to check in at the studio kiosk in one step.
              </p>
              <button
                type="button"
                onClick={() => setCheckedIn(true)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.98]"
              >
                {checkedIn ? (
                  <>
                    <Check className="size-4" /> Checked In
                  </>
                ) : (
                  <>
                    <ScanLine className="size-4" /> 1-Tap Check-In
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Next session */}
      <SectionLabel>Next Session</SectionLabel>
      <section className="px-5">
        <div className="rounded-2xl border border-white/10 bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" />
              Live • starts in {hours}h {mins}m
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {nextSession.date} · {nextSession.time}
            </span>
          </div>
          <p className="mt-3 font-serif text-xl font-semibold">{nextSession.service}</p>
          <p className="text-sm text-muted-foreground">with {nextSession.barber}</p>
          <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="size-4 text-primary" />
              {nextSession.branch}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-4 text-primary" />
              {nextSession.station}
            </span>
          </div>
        </div>
      </section>

      {/* Past haircuts carousel */}
      <SectionLabel>Past Haircuts</SectionLabel>
      <section className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-1">
        {pastHaircuts.map((cut) => (
          <div
            key={cut.id}
            className="w-40 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-card"
          >
            <div className="relative h-28 w-full">
              <Image src={cut.photo || "/placeholder.svg"} alt={cut.title} fill className="object-cover" />
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold leading-tight">{cut.title}</p>
              <p className="text-xs text-primary">{cut.guard}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{cut.date}</p>
            </div>
          </div>
        ))}
      </section>

      {/* L-Bar quick order */}
      <SectionLabel>L-Bar Quick-Order</SectionLabel>
      <section className="px-5 pb-6">
        <div className="rounded-2xl border border-white/10 bg-card">
          {beverages.map((bev, i) => (
            <div
              key={bev.id}
              className={`flex items-center justify-between p-3.5 ${i !== 0 ? "border-t border-white/10" : ""}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-primary/10">
                  <Coffee className="size-4 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-medium">{bev.name}</p>
                  <p className="text-[11px] text-muted-foreground">{bev.note}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOrderedId(bev.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  orderedId === bev.id
                    ? "bg-primary text-primary-foreground"
                    : "border border-white/15 text-foreground"
                }`}
              >
                {orderedId === bev.id ? "Ordered" : "Order"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
