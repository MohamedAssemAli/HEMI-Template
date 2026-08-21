"use client"

import { useState } from "react"
import {
  Plus,
  MapPin,
  Lock,
  Check,
  ChevronLeft,
  Scissors,
  Coffee,
  CreditCard,
  Star,
  Calendar,
  ArrowUpRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  member,
  branches,
  barbers,
  beverages,
  activeBookings,
  pastBookings,
} from "@/lib/hemi-data"
import { QrCode } from "./qr-code"
import { ScreenHeader } from "./primitives"
import { StatusDialog } from "./dialog"

const slots = ["12:00", "1:30", "3:00", "4:30", "6:00", "7:30"]
const addOns = [
  { id: "hot", name: "Hot Towel Ritual", price: "EGP 120" },
  { id: "mask", name: "Charcoal Face Mask", price: "EGP 200" },
  { id: "wax", name: "Styling Wax (take-home)", price: "EGP 150" },
]

export function BookingsTab() {
  const [segment, setSegment] = useState<"active" | "past">("active")
  const [flow, setFlow] = useState(false)

  const list = segment === "active" ? activeBookings : pastBookings

  return (
    <div className="flex flex-col">
      <ScreenHeader subtitle="Your Studio" title="Bookings" />

      {/* Segmented control */}
      <div className="px-5">
        <div className="flex rounded-full border border-white/10 bg-card p-1">
          {(["active", "past"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSegment(s)}
              className={cn(
                "flex-1 rounded-full py-2 text-sm font-medium capitalize transition-colors",
                segment === s
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground",
              )}
            >
              {s === "active" ? "Active Bookings" : "Past History"}
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pt-4">
        <button
          type="button"
          onClick={() => setFlow(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.99]"
        >
          <Plus className="size-4" /> Create New Session
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col gap-3 px-5 py-4">
        {list.map((b) => (
          <div key={b.id} className="rounded-2xl border border-white/10 bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg font-semibold leading-tight">{b.service}</p>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide",
                  b.status === "Confirmed"
                    ? "bg-primary/15 text-primary"
                    : "bg-white/5 text-muted-foreground",
                )}
              >
                {b.status}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">with {b.barber}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4 text-primary" />
                {b.date} · {b.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-primary" />
                {b.branch}
              </span>
            </div>
          </div>
        ))}
      </div>

      {flow && <BookingFlow onClose={() => setFlow(false)} />}
    </div>
  )
}

function BookingFlow({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1)
  const [branch, setBranch] = useState(branches[0].id)
  const [showUpgrade, setShowUpgrade] = useState(false)
  const [slot, setSlot] = useState<string | null>(null)
  const [pickBarber, setPickBarber] = useState(false)
  const [barber, setBarber] = useState("auto")
  const [perks, setPerks] = useState<string[]>(["esp"])
  const [extras, setExtras] = useState<string[]>([])

  const canChooseBarber = member.tier !== "Express"
  const extraCost = extras.reduce((sum, id) => {
    const a = addOns.find((x) => x.id === id)
    return sum + (a ? Number(a.price.replace(/[^\d]/g, "")) : 0)
  }, 0)

  const toggle = (arr: string[], set: (v: string[]) => void, id: string) =>
    set(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id])

  const stepTitles = [
    "Select Branch",
    "Date & Slot",
    "Your Barber",
    "Perks & L-Bar",
    "Add-Ons",
    "Confirmed",
  ]

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-background">
      {/* Flow header */}
      <div className="flex items-center gap-3 px-5 pb-3 pt-14">
        {step > 1 && step < 6 ? (
          <button
            type="button"
            aria-label="Back"
            onClick={() => setStep((s) => s - 1)}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-card"
          >
            <ChevronLeft className="size-5" />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-card"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-primary/80">
            Step {Math.min(step, 5)} of 5
          </p>
          <p className="font-serif text-xl font-semibold leading-tight">{stepTitles[step - 1]}</p>
        </div>
      </div>

      {/* Progress */}
      {step < 6 && (
        <div className="flex gap-1.5 px-5 pb-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full",
                i <= step ? "bg-primary" : "bg-white/10",
              )}
            />
          ))}
        </div>
      )}

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28">
        {/* Step 1 — Branch */}
        {step === 1 && (
          <div className="flex flex-col gap-3">
            {branches.map((b) => {
              const locked = member.tier === "Express" && !b.home
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => (locked ? setShowUpgrade(true) : setBranch(b.id))}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left transition-colors",
                    branch === b.id && !locked
                      ? "border-primary bg-primary/10"
                      : "border-white/10 bg-card",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-primary/10">
                      <MapPin className="size-4 text-primary" />
                    </span>
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold">
                        {b.name}
                        {b.home && (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] uppercase tracking-wide text-muted-foreground">
                            Home
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">{b.area}</p>
                    </div>
                  </div>
                  {locked ? (
                    <Lock className="size-4 text-muted-foreground" />
                  ) : branch === b.id ? (
                    <Check className="size-5 text-primary" />
                  ) : null}
                </button>
              )
            })}
            <p className="px-1 text-xs text-muted-foreground">
              {member.tier} tier · 1 cross-branch pass available this month.
            </p>
          </div>
        )}

        {/* Step 2 — Date & slot */}
        {step === 2 && (
          <div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-4">
              {["Today", "Fri 30", "Sat 31", "Sun 01", "Mon 02"].map((d, i) => (
                <button
                  key={d}
                  type="button"
                  className={cn(
                    "flex min-w-[64px] flex-col items-center rounded-2xl border px-3 py-2.5",
                    i === 0 ? "border-primary bg-primary/10" : "border-white/10 bg-card",
                  )}
                >
                  <span className="text-xs text-muted-foreground">{d.split(" ")[0]}</span>
                  <span className="text-lg font-semibold">{d.split(" ")[1] ?? "•"}</span>
                </button>
              ))}
            </div>
            <p className="pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Available Slots
            </p>
            <div className="grid grid-cols-3 gap-2">
              {slots.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSlot(t)}
                  className={cn(
                    "rounded-xl border py-3 text-sm font-medium",
                    slot === t
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-white/10 bg-card",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 — Barber */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-card p-4">
              <div>
                <p className="text-sm font-semibold">Choose my barber</p>
                <p className="text-xs text-muted-foreground">
                  {canChooseBarber
                    ? "Unlocked for your tier"
                    : "Signature & Ultimate only"}
                </p>
              </div>
              <button
                type="button"
                disabled={!canChooseBarber}
                onClick={() => setPickBarber((v) => !v)}
                className={cn(
                  "relative h-7 w-12 rounded-full transition-colors",
                  pickBarber && canChooseBarber ? "bg-primary" : "bg-white/15",
                  !canChooseBarber && "opacity-50",
                )}
                aria-pressed={pickBarber}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-6 rounded-full bg-white transition-transform",
                    pickBarber && canChooseBarber ? "translate-x-5" : "translate-x-0.5",
                  )}
                />
              </button>
            </div>

            {pickBarber && canChooseBarber ? (
              barbers
                .filter((b) => b.id !== "auto")
                .map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBarber(b.id)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border p-4 text-left",
                      barber === b.id ? "border-primary bg-primary/10" : "border-white/10 bg-card",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-full bg-primary/10">
                        <Scissors className="size-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{b.name}</p>
                        <p className="text-xs text-muted-foreground">{b.role}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <Star className="size-3.5 fill-primary text-primary" />
                      {b.rating.toFixed(1)}
                    </span>
                  </button>
                ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-card p-5 text-center">
                <Scissors className="mx-auto size-6 text-primary" />
                <p className="mt-2 text-sm font-semibold">First Available</p>
                <p className="text-xs text-muted-foreground">
                  We&apos;ll route you to the next open master barber.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 4 — Perks & L-Bar */}
        {step === 4 && (
          <div className="flex flex-col gap-2">
            {beverages.map((bev) => {
              const on = perks.includes(bev.id)
              return (
                <button
                  key={bev.id}
                  type="button"
                  onClick={() => toggle(perks, setPerks, bev.id)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left",
                    on ? "border-primary bg-primary/10" : "border-white/10 bg-card",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-primary/10">
                      <Coffee className="size-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{bev.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {bev.included ? "Included" : bev.note}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "grid size-6 place-items-center rounded-full border",
                      on ? "border-primary bg-primary" : "border-white/20",
                    )}
                  >
                    {on && <Check className="size-4 text-primary-foreground" />}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {/* Step 5 — Add-ons */}
        {step === 5 && (
          <div className="flex flex-col gap-3">
            {addOns.map((a) => {
              const on = extras.includes(a.id)
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => toggle(extras, setExtras, a.id)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left",
                    on ? "border-primary bg-primary/10" : "border-white/10 bg-card",
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold">{a.name}</p>
                    <p className="text-xs text-primary">{a.price}</p>
                  </div>
                  <span
                    className={cn(
                      "grid size-6 place-items-center rounded-full border",
                      on ? "border-primary bg-primary" : "border-white/20",
                    )}
                  >
                    {on && <Check className="size-4 text-primary-foreground" />}
                  </span>
                </button>
              )
            })}
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-card p-4 text-sm">
              <CreditCard className="size-4 text-primary" />
              <span className="text-muted-foreground">
                {extras.length > 0
                  ? `EGP ${extraCost} via Paymob at confirmation`
                  : "No extra charge — all inclusive"}
              </span>
            </div>
          </div>
        )}

        {/* Step 6 — Confirmation */}
        {step === 6 && (
          <div className="flex flex-col items-center pt-4 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-primary/15">
              <Check className="size-7 text-primary" />
            </span>
            <p className="mt-4 font-serif text-2xl font-semibold">Session Confirmed</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your encrypted dynamic QR pass is ready.
            </p>
            <div className="mx-auto mt-5 w-44">
              <QrCode />
            </div>
            <div className="mt-5 w-full rounded-2xl border border-white/10 bg-card p-4 text-left text-sm">
              <Row label="Branch" value={branches.find((b) => b.id === branch)?.name ?? ""} />
              <Row label="Time" value={slot ? `${slot} PM` : "6:30 PM"} />
              <Row
                label="Barber"
                value={
                  pickBarber
                    ? barbers.find((b) => b.id === barber)?.name ?? "First Available"
                    : "First Available"
                }
              />
              <Row label="Extras" value={extras.length ? `EGP ${extraCost}` : "Included"} />
            </div>
          </div>
        )}
      </div>

      {/* Footer action */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-background/90 px-5 pb-8 pt-3 backdrop-blur-xl">
        {step < 5 && (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            disabled={step === 2 && !slot}
            className="w-full rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            Continue
          </button>
        )}
        {step === 5 && (
          <button
            type="button"
            onClick={() => setStep(6)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground"
          >
            {extras.length > 0 ? (
              <>
                <CreditCard className="size-4" /> Pay &amp; Confirm
              </>
            ) : (
              "Confirm Booking"
            )}
          </button>
        )}
        {step === 6 && (
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border border-white/15 py-3.5 text-sm font-semibold"
          >
            Done
          </button>
        )}
      </div>

      {/* Upgrade modal */}
      {showUpgrade && (
        <div className="absolute inset-0 z-[60] flex items-end bg-black/60 p-4">
          <div className="w-full rounded-3xl border border-primary/25 bg-card p-6 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary/15">
              <Lock className="size-5 text-primary" />
            </span>
            <p className="mt-3 font-serif text-xl font-semibold">Branch Locked</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Cross-branch access is a Signature &amp; Ultimate perk. Upgrade to book beyond your
              home branch.
            </p>
            <button
              type="button"
              onClick={() => setShowUpgrade(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3 text-sm font-semibold text-primary-foreground"
            >
              View Plans <ArrowUpRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowUpgrade(false)}
              className="mt-2 w-full py-2 text-sm text-muted-foreground"
            >
              Not now
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 py-2 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
