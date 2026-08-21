import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string
  subtitle?: string
  right?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between px-5 pb-3 pt-5">
      <div>
        {subtitle && (
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary/80">
            {subtitle}
          </p>
        )}
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground">
          {title}
        </h1>
      </div>
      {right}
    </div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="px-5 pb-2 pt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </h2>
  )
}

export function GoldBadge({ children }: { children: ReactNode }) {
  return (
    <span className="gold-gradient inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
      {children}
    </span>
  )
}

export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-card p-4",
        className,
      )}
    >
      {children}
    </div>
  )
}
