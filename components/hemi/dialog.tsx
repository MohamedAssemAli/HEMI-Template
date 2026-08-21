"use client"

import type { ReactNode } from "react"
import { useEffect } from "react"
import { X, Check, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Unified overlay primitives for the HEMI app.
 * Every modal, sheet, and confirmation dialog renders through these so the
 * blur, backdrop, radius, and motion stay identical across the whole app.
 */

function useLockScroll(open: boolean) {
  useEffect(() => {
    if (!open) return
    // The app scrolls inside the phone frame, not the document, so this is a
    // lightweight guard only; still harmless on the host page.
    return () => {}
  }, [open])
}

export function Overlay({
  open,
  onClose,
  children,
  align = "end",
  dismissable = true,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  align?: "end" | "center"
  dismissable?: boolean
}) {
  useLockScroll(open)
  if (!open) return null
  return (
    <div
      className={cn(
        "absolute inset-0 z-[70] flex bg-black/65 p-4 backdrop-blur-sm",
        align === "end" ? "items-end" : "items-center",
        "animate-in fade-in duration-200",
      )}
      onClick={() => dismissable && onClose()}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "w-full duration-300",
          align === "end"
            ? "animate-in slide-in-from-bottom-6"
            : "animate-in zoom-in-95",
        )}
      >
        {children}
      </div>
    </div>
  )
}

/** A bottom sheet with a title bar and close affordance. */
export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <Overlay open={open} onClose={onClose} align="end">
      <div className="max-h-[82%] overflow-hidden rounded-3xl border border-white/12 bg-card shadow-2xl shadow-black/50">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            {subtitle && (
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/80">
                {subtitle}
              </p>
            )}
            <h2 className="font-serif text-xl font-semibold leading-tight">{title}</h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 bg-background/50 text-muted-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="no-scrollbar max-h-[60vh] overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-white/10 px-5 py-4">{footer}</div>}
      </div>
    </Overlay>
  )
}

/** A centered status dialog used for success / warning confirmations. */
export function StatusDialog({
  open,
  onClose,
  tone = "success",
  title,
  message,
  children,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
}: {
  open: boolean
  onClose: () => void
  tone?: "success" | "warning"
  title: string
  message?: string
  children?: ReactNode
  primaryLabel?: string
  onPrimary?: () => void
  secondaryLabel?: string
  onSecondary?: () => void
}) {
  const Icon = tone === "success" ? Check : AlertTriangle
  return (
    <Overlay open={open} onClose={onClose} align="center">
      <div className="mx-auto max-w-[340px] rounded-3xl border border-primary/25 bg-card p-6 text-center shadow-2xl shadow-black/50">
        <span
          className={cn(
            "mx-auto grid size-14 place-items-center rounded-full",
            tone === "success" ? "bg-primary/15" : "bg-destructive/15",
          )}
        >
          <Icon
            className={cn("size-7", tone === "success" ? "text-primary" : "text-destructive")}
            strokeWidth={2.4}
          />
        </span>
        <h2 className="mt-4 font-serif text-2xl font-semibold text-balance">{title}</h2>
        {message && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
            {message}
          </p>
        )}
        {children && <div className="mt-4 text-left">{children}</div>}
        {primaryLabel && (
          <button
            type="button"
            onClick={onPrimary ?? onClose}
            className="mt-5 w-full rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.99]"
          >
            {primaryLabel}
          </button>
        )}
        {secondaryLabel && (
          <button
            type="button"
            onClick={onSecondary ?? onClose}
            className="mt-2 w-full py-2 text-sm font-medium text-muted-foreground"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </Overlay>
  )
}

/** A full-height in-app screen that slides over the tabs (notifications, forms). */
export function OverlayScreen({
  open,
  onClose,
  children,
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
}) {
  if (!open) return null
  return (
    <div className="absolute inset-0 z-[65] flex flex-col bg-background animate-in slide-in-from-right-4 fade-in duration-300">
      {children}
    </div>
  )
}
