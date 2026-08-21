"use client"

import { useState } from "react"
import { Crown, Gift, Copy, Check, ArrowUpRight, CalendarClock, Sparkles } from "lucide-react"
import { member, referral, tierConfig } from "@/lib/hemi-data"
import { ScreenHeader, SectionLabel } from "./primitives"

export function MembershipTab() {
  const [copied, setCopied] = useState(false)
  const cfg = tierConfig[member.tier]

  const copy = () => {
    navigator.clipboard?.writeText(referral.code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  // Referral accumulator ring geometry
  const r = 52
  const c = 2 * Math.PI * r
  const progress = (referral.filled / referral.ring) * c

  return (
    <div className="flex flex-col">
      <ScreenHeader subtitle="Your Plan" title="Membership" />

      {/* Active plan card */}
      <section className="px-5">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 p-5">
          <div className="gold-gradient absolute inset-0 opacity-15" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-primary">
                <Crown className="size-4" />
                <span className="text-sm font-semibold uppercase tracking-[0.14em]">
                  {member.tier}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary">
                <span className="size-1.5 rounded-full bg-primary" /> Active
              </span>
            </div>

            <p className="mt-4 font-serif text-3xl font-semibold">{member.billing}</p>
            <p className="text-sm text-muted-foreground">Auto-renews · Paymob</p>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Start</p>
                <p className="font-medium">{member.planStart}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Renews</p>
                <p className="font-medium">{member.planEnd}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan perks */}
      <SectionLabel>Plan Access</SectionLabel>
      <section className="grid grid-cols-2 gap-3 px-5">
        <PerkTile
          icon={<CalendarClock className="size-4 text-primary" />}
          label="Branch Access"
          value={cfg.branchAccess}
        />
        <PerkTile
          icon={<Sparkles className="size-4 text-primary" />}
          label="Barber Choice"
          value={cfg.barberChoice ? "Unlocked" : "Auto-assign"}
        />
      </section>

      {/* Monthly activity summary */}
      <SectionLabel>This Month</SectionLabel>
      <section className="px-5">
        <div className="rounded-2xl border border-white/10 bg-card p-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-serif text-4xl font-semibold leading-none">
                {member.visitsThisMonth}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">visits enjoyed</p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              On track
            </span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < member.visitsThisMonth ? "bg-primary" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Referral engine */}
      <SectionLabel>Referral Engine</SectionLabel>
      <section className="px-5">
        <div className="rounded-2xl border border-white/10 bg-card p-5">
          <div className="flex items-center gap-5">
            {/* Accumulator ring */}
            <div className="relative size-32 shrink-0">
              <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke="oklch(1 0 0 / 10%)"
                  strokeWidth="9"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={c - progress}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-2xl font-semibold">
                  {referral.filled}
                  <span className="text-muted-foreground">/{referral.ring}</span>
                </span>
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  referrals
                </span>
              </div>
            </div>
            <div className="flex-1">
              <p className="flex items-center gap-1.5 font-serif text-lg font-semibold">
                <Gift className="size-4 text-primary" /> 2-Sided Rewards
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Both you and your friend earn. Complete the ring for {referral.reward}.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={copy}
            className="mt-4 flex w-full items-center justify-between rounded-xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3"
          >
            <span className="font-mono text-sm font-semibold tracking-wide text-primary">
              {referral.code}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
              {copied ? "Copied" : "Copy"}
            </span>
          </button>
        </div>
      </section>

      {/* Upgrade CTA */}
      <section className="px-5 py-5">
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground transition-transform active:scale-[0.99]"
        >
          <span className="text-left">
            <span className="block text-sm font-bold">Upgrade / Change Plan</span>
            <span className="block text-xs opacity-70">Prorated · Paymob checkout</span>
          </span>
          <ArrowUpRight className="size-5" />
        </button>
      </section>
    </div>
  )
}

function PerkTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card p-4">
      <span className="grid size-9 place-items-center rounded-full bg-primary/10">{icon}</span>
      <p className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold leading-snug">{value}</p>
    </div>
  )
}
