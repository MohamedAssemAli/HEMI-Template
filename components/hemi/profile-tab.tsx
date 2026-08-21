"use client"

import Image from "next/image"
import { useState } from "react"
import {
  Scissors,
  CreditCard,
  Receipt,
  Languages,
  Fingerprint,
  Headphones,
  ChevronRight,
  Bell,
  LogOut,
  Pencil,
} from "lucide-react"
import { member } from "@/lib/hemi-data"
import { ScreenHeader, SectionLabel, GoldBadge } from "./primitives"
import { useAppNav } from "./app-nav"
import { cn } from "@/lib/utils"

const guardPrefs = [
  { area: "Sides", value: "Guard 1.5" },
  { area: "Top", value: "Scissor" },
  { area: "Fade", value: "Low taper" },
  { area: "Beard", value: "Guard 3" },
]

const receipts = [
  { id: "r1", label: "Signature Cut & Beard", date: "24 May 2026", amount: "EGP 0 · Included" },
  { id: "r2", label: "Hot Towel Ritual", date: "24 May 2026", amount: "EGP 120" },
  { id: "r3", label: "Monthly Membership", date: "01 May 2026", amount: "EGP 3,200" },
]

export function ProfileTab() {
  const { openNotifications, openSupport, openProfileView, openEditProfile, logout } = useAppNav()
  const [biometrics, setBiometrics] = useState(true)
  const [lang, setLang] = useState<"EN" | "AR">("EN")

  return (
    <div className="flex flex-col">
      <ScreenHeader subtitle="Account" title="Profile" />

      {/* Identity card */}
      <section className="px-5">
        <button
          type="button"
          onClick={openProfileView}
          className="flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-card p-4 text-left transition-colors active:bg-white/5"
        >
          <Image
            src={member.avatar || "/placeholder.svg"}
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-2xl border border-primary/40 object-cover"
          />
          <div className="flex-1">
            <p className="font-serif text-xl font-semibold leading-tight">{member.name}</p>
            <p className="text-xs text-muted-foreground">Member #{member.memberId}</p>
            <div className="mt-1.5">
              <GoldBadge>{member.tier} Tier</GoldBadge>
            </div>
          </div>
          <ChevronRight className="size-5 text-muted-foreground" />
        </button>
      </section>

      {/* Style profile */}
      <SectionLabel>Personal Style Profile</SectionLabel>
      <section className="px-5">
        <div className="rounded-2xl border border-white/10 bg-card p-4">
          <div className="flex items-center gap-2 pb-3">
            <Scissors className="size-4 text-primary" />
            <p className="text-sm font-semibold">Guard Numbers &amp; Fade</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {guardPrefs.map((g) => (
              <div key={g.area} className="rounded-xl bg-white/5 p-3">
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {g.area}
                </p>
                <p className="text-sm font-semibold text-primary">{g.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payments & receipts */}
      <SectionLabel>Payments &amp; Receipts</SectionLabel>
      <section className="px-5">
        <div className="rounded-2xl border border-white/10 bg-card">
          <RowLink icon={<CreditCard className="size-4 text-primary" />} label="Saved Paymob Methods" hint="Visa •• 4921" />
          <div className="border-t border-white/10" />
          <div className="p-4">
            <div className="flex items-center gap-2 pb-2">
              <Receipt className="size-4 text-primary" />
              <p className="text-sm font-semibold">Recent Receipts</p>
            </div>
            {receipts.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between border-b border-white/5 py-2.5 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{r.label}</p>
                  <p className="text-[11px] text-muted-foreground">{r.date}</p>
                </div>
                <span className="text-sm text-muted-foreground">{r.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App settings */}
      <SectionLabel>App Settings</SectionLabel>
      <section className="px-5 pb-6">
        <div className="rounded-2xl border border-white/10 bg-card">
          {/* Language */}
          <div className="flex items-center justify-between p-4">
            <span className="flex items-center gap-3">
              <Languages className="size-4 text-primary" />
              <span className="text-sm font-medium">Language</span>
            </span>
            <div className="flex rounded-full border border-white/10 p-0.5">
              {(["EN", "AR"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                    lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10" />

          {/* Biometrics */}
          <div className="flex items-center justify-between p-4">
            <span className="flex items-center gap-3">
              <Fingerprint className="size-4 text-primary" />
              <span className="text-sm font-medium">Biometric Login</span>
            </span>
            <button
              type="button"
              onClick={() => setBiometrics((v) => !v)}
              aria-pressed={biometrics}
              className={cn(
                "relative h-7 w-12 rounded-full transition-colors",
                biometrics ? "bg-primary" : "bg-white/15",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 size-6 rounded-full bg-white transition-transform",
                  biometrics ? "translate-x-5" : "translate-x-0.5",
                )}
              />
            </button>
          </div>
          <div className="border-t border-white/10" />

          <RowLink
            icon={<Pencil className="size-4 text-primary" />}
            label="Edit Profile"
            onClick={openEditProfile}
          />
          <div className="border-t border-white/10" />
          <RowLink
            icon={<Bell className="size-4 text-primary" />}
            label="Notifications"
            hint="On"
            onClick={openNotifications}
          />
          <div className="border-t border-white/10" />
          <RowLink
            icon={<Headphones className="size-4 text-primary" />}
            label="Concierge Support"
            hint="24/7"
            onClick={openSupport}
          />
        </div>

        <button
          type="button"
          onClick={logout}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 py-3.5 text-sm font-semibold text-muted-foreground"
        >
          <LogOut className="size-4" /> Sign Out
        </button>
      </section>
    </div>
  )
}

function RowLink({
  icon,
  label,
  hint,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  hint?: string
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between p-4 text-left"
    >
      <span className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </span>
      <span className="flex items-center gap-2 text-xs text-muted-foreground">
        {hint}
        <ChevronRight className="size-4" />
      </span>
    </button>
  )
}
