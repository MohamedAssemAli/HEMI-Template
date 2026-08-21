import type { ReactNode } from "react"

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      {/* Device body */}
      <div className="relative rounded-[2.75rem] border border-white/10 bg-black p-2.5 shadow-2xl shadow-black/60 ring-1 ring-white/5">
        {/* Screen */}
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.1rem] bg-background">
          {/* Notch */}
          <div className="pointer-events-none absolute left-1/2 top-2.5 z-50 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
          {children}
        </div>
      </div>
    </div>
  )
}
