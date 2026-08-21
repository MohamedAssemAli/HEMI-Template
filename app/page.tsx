"use client"

import { useState } from "react"
import { PhoneFrame } from "@/components/hemi/phone-frame"
import { BottomNav, type TabId } from "@/components/hemi/bottom-nav"
import { HomeTab } from "@/components/hemi/home-tab"
import { BookingsTab } from "@/components/hemi/bookings-tab"
import { MembershipTab } from "@/components/hemi/membership-tab"
import { ProfileTab } from "@/components/hemi/profile-tab"

export default function Page() {
  const [tab, setTab] = useState<TabId>("home")

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8">
      {/* Ambient brand watermark for desktop */}
      <div className="pointer-events-none fixed inset-0 hidden items-center justify-center lg:flex">
        <p className="font-serif text-[22vw] font-semibold leading-none text-white/[0.015]">
          HEMI
        </p>
      </div>

      <div className="relative flex w-full max-w-5xl flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Desktop intro copy */}
        <div className="hidden max-w-sm lg:block">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Hemi Studio
          </p>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] text-balance">
            The members-only grooming companion.
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Check in with a tap, book tier-gated sessions across branches, order from the L-Bar,
            and manage your membership — all from the palm of your hand.
          </p>
          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <span>
              <span className="font-serif text-2xl font-semibold text-foreground">3</span> Branches
            </span>
            <span>
              <span className="font-serif text-2xl font-semibold text-foreground">3</span> Tiers
            </span>
            <span>
              <span className="font-serif text-2xl font-semibold text-foreground">24/7</span>{" "}
              Concierge
            </span>
          </div>
        </div>

        {/* The app */}
        <PhoneFrame>
          <div className="no-scrollbar h-full overflow-y-auto pb-24">
            {tab === "home" && <HomeTab />}
            {tab === "bookings" && <BookingsTab />}
            {tab === "membership" && <MembershipTab />}
            {tab === "profile" && <ProfileTab />}
          </div>
          <BottomNav active={tab} onChange={setTab} />
        </PhoneFrame>
      </div>
    </main>
  )
}
