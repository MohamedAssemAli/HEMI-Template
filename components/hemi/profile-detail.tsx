"use client"

import Image from "next/image"
import { useState } from "react"
import {
  ChevronLeft,
  Pencil,
  Phone,
  Mail,
  Cake,
  MapPin,
  User,
  Camera,
  Check,
} from "lucide-react"
import { member, profileDetails } from "@/lib/hemi-data"
import { GoldBadge } from "./primitives"
import { StatusDialog } from "./dialog"

/* ------------------------------ Profile view ------------------------------ */

export function ProfileView({
  onClose,
  onEdit,
}: {
  onClose: () => void
  onEdit: () => void
}) {
  const rows = [
    { icon: Phone, label: "Phone", value: profileDetails.phone },
    { icon: Mail, label: "Email", value: profileDetails.email },
    { icon: User, label: "Gender", value: profileDetails.gender },
    { icon: Cake, label: "Birthday", value: profileDetails.birthday },
    { icon: MapPin, label: "City", value: profileDetails.city },
  ]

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
          <h1 className="font-serif text-2xl font-semibold leading-tight">My Profile</h1>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-card px-3 py-1.5 text-xs font-semibold text-primary"
        >
          <Pencil className="size-3.5" /> Edit
        </button>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8">
        <div className="flex flex-col items-center rounded-3xl border border-primary/20 bg-gradient-to-b from-primary/10 to-card p-6 text-center">
          <Image
            src={member.avatar || "/placeholder.svg"}
            alt=""
            width={88}
            height={88}
            className="size-22 rounded-3xl border border-primary/40 object-cover"
            style={{ width: 88, height: 88 }}
          />
          <p className="mt-3 font-serif text-2xl font-semibold leading-tight">{member.name}</p>
          <p className="text-xs text-muted-foreground">Member #{member.memberId}</p>
          <div className="mt-2">
            <GoldBadge>{member.tier} Tier</GoldBadge>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Stat label="Member since" value={profileDetails.memberSince} />
          <Stat label="Home branch" value={member.homeBranch} />
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-card">
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`flex items-center gap-3 p-4 ${i !== 0 ? "border-t border-white/10" : ""}`}
            >
              <span className="grid size-9 place-items-center rounded-full bg-primary/10">
                <r.icon className="size-4 text-primary" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {r.label}
                </p>
                <p className="text-sm font-medium">{r.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card p-4">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-pretty">{value}</p>
    </div>
  )
}

/* ------------------------------ Edit profile ------------------------------ */

export function EditProfile({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: member.name,
    phone: profileDetails.phone,
    email: profileDetails.email,
    city: profileDetails.city,
    birthday: profileDetails.birthday,
  })
  const [saved, setSaved] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value })

  const fields: { key: keyof typeof form; label: string; icon: typeof User; type?: string }[] = [
    { key: "name", label: "Full name", icon: User },
    { key: "phone", label: "Phone", icon: Phone, type: "tel" },
    { key: "email", label: "Email", icon: Mail, type: "email" },
    { key: "birthday", label: "Birthday", icon: Cake },
    { key: "city", label: "City", icon: MapPin },
  ]

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-5 pb-3 pt-14">
        <button
          type="button"
          aria-label="Back"
          onClick={onClose}
          className="grid size-9 place-items-center rounded-full border border-white/10 bg-card"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="font-serif text-2xl font-semibold leading-tight">Edit Profile</h1>
      </header>

      <form
        className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28"
        onSubmit={(e) => {
          e.preventDefault()
          setSaved(true)
        }}
      >
        <div className="flex flex-col items-center py-2">
          <div className="relative">
            <Image
              src={member.avatar || "/placeholder.svg"}
              alt=""
              width={88}
              height={88}
              className="size-22 rounded-3xl border border-primary/40 object-cover"
              style={{ width: 88, height: 88 }}
            />
            <span className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-2 border-background bg-primary text-primary-foreground">
              <Camera className="size-4" />
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Tap to change photo</p>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {fields.map((f) => (
            <div key={f.key}>
              <p className="pb-1.5 pl-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {f.label}
              </p>
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card px-4 py-3.5 focus-within:border-primary/60">
                <f.icon className="size-4 text-primary" />
                <input
                  type={f.type ?? "text"}
                  value={form[f.key]}
                  onChange={set(f.key)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </label>
            </div>
          ))}
        </div>
      </form>

      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-background/90 px-5 pb-8 pt-3 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground"
        >
          <Check className="size-4" /> Save Changes
        </button>
      </div>

      <StatusDialog
        open={saved}
        onClose={onClose}
        title="Profile updated"
        message="Your details have been saved to your membership."
        primaryLabel="Done"
        onPrimary={onClose}
      />
    </div>
  )
}
