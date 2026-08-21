"use client"

import { useState } from "react"
import { ChevronLeft, Paperclip, Send, MessageSquareWarning, Phone } from "lucide-react"
import { supportTopics, branches } from "@/lib/hemi-data"
import { StatusDialog } from "./dialog"
import { cn } from "@/lib/utils"

export function SupportForm({ onClose }: { onClose: () => void }) {
  const [topic, setTopic] = useState(supportTopics[0])
  const [branch, setBranch] = useState(branches[0].name)
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const valid = message.trim().length >= 10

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
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/80">
            Concierge
          </p>
          <h1 className="font-serif text-2xl font-semibold leading-tight">Contact Support</h1>
        </div>
      </header>

      <form
        className="no-scrollbar flex-1 overflow-y-auto px-5 pb-28"
        onSubmit={(e) => {
          e.preventDefault()
          if (valid) setSubmitted(true)
        }}
      >
        <div className="flex items-start gap-3 rounded-2xl border border-primary/25 bg-primary/[0.07] p-4">
          <MessageSquareWarning className="mt-0.5 size-5 shrink-0 text-primary" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Log a complaint or ask us anything. Our concierge team typically replies within an hour
            during studio hours.
          </p>
        </div>

        <p className="pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Topic
        </p>
        <div className="flex flex-wrap gap-2">
          {supportTopics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                topic === t
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-white/10 bg-card text-muted-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Related branch
        </p>
        <div className="rounded-2xl border border-white/10 bg-card">
          {branches.map((b, i) => (
            <label
              key={b.id}
              className={cn(
                "flex cursor-pointer items-center justify-between p-4",
                i !== 0 && "border-t border-white/10",
              )}
            >
              <span className="text-sm font-medium">{b.name}</span>
              <input
                type="radio"
                name="branch"
                className="sr-only"
                checked={branch === b.name}
                onChange={() => setBranch(b.name)}
              />
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full border",
                  branch === b.name ? "border-primary" : "border-white/25",
                )}
              >
                {branch === b.name && <span className="size-2.5 rounded-full bg-primary" />}
              </span>
            </label>
          ))}
        </div>

        <p className="pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Details
        </p>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          placeholder="Describe what happened so we can make it right…"
          className="w-full resize-none rounded-2xl border border-white/10 bg-card p-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/60"
        />
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground"
          >
            <Paperclip className="size-4 text-primary" /> Attach photo
          </button>
          <span className="text-[11px] text-muted-foreground">{message.length}/500</span>
        </div>

        <a
          href="tel:+2000000000"
          className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-card py-3 text-sm font-semibold text-foreground"
        >
          <Phone className="size-4 text-primary" /> Call the concierge instead
        </a>
      </form>

      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-background/90 px-5 pb-8 pt-3 backdrop-blur-xl">
        <button
          type="submit"
          onClick={(e) => {
            e.preventDefault()
            if (valid) setSubmitted(true)
          }}
          disabled={!valid}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-40"
        >
          <Send className="size-4" /> Submit Complaint
        </button>
      </div>

      <StatusDialog
        open={submitted}
        onClose={onClose}
        title="Complaint received"
        message={`Ticket #HS-${Math.floor(1000 + Math.random() * 9000)} · ${topic}. Our concierge team will reach out shortly.`}
        primaryLabel="Back to Profile"
        onPrimary={onClose}
      />
    </div>
  )
}
