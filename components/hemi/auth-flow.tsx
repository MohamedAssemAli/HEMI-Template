"use client"

import { useEffect, useRef, useState } from "react"
import {
  Scissors,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Crown,
  Phone,
  User,
  Mail,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Stage = "splash" | "onboarding" | "login" | "signup" | "otp"

const slides = [
  {
    icon: Scissors,
    title: "Grooming, elevated",
    body: "Book master barbers, sculpt your signature look, and check in with a single tap.",
  },
  {
    icon: MapPin,
    title: "Every branch, one pass",
    body: "Your encrypted membership pass unlocks the studio kiosk across all HEMI locations.",
  },
  {
    icon: Crown,
    title: "Members-only perks",
    body: "L-Bar service, tier-gated sessions, and rewards that grow with every visit.",
  },
]

export function AuthFlow({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<Stage>("splash")
  const [slide, setSlide] = useState(0)
  const [pendingFrom, setPendingFrom] = useState<"login" | "signup">("login")

  useEffect(() => {
    if (stage !== "splash") return
    const t = setTimeout(() => setStage("onboarding"), 2000)
    return () => clearTimeout(t)
  }, [stage])

  if (stage === "splash") return <Splash onSkip={() => setStage("onboarding")} />

  if (stage === "onboarding")
    return (
      <Onboarding
        slide={slide}
        setSlide={setSlide}
        onDone={() => setStage("login")}
      />
    )

  if (stage === "login")
    return (
      <Login
        onOtp={() => {
          setPendingFrom("login")
          setStage("otp")
        }}
        onSignup={() => setStage("signup")}
      />
    )

  if (stage === "signup")
    return (
      <Signup
        onOtp={() => {
          setPendingFrom("signup")
          setStage("otp")
        }}
        onBack={() => setStage("login")}
      />
    )

  return (
    <Otp
      context={pendingFrom}
      onBack={() => setStage(pendingFrom)}
      onVerified={onComplete}
    />
  )
}

/* ---------------------------------- Splash --------------------------------- */

function Splash({ onSkip }: { onSkip: () => void }) {
  return (
    <button
      type="button"
      onClick={onSkip}
      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-background via-background to-primary/10 px-8 text-center"
    >
      <span className="grid size-20 place-items-center rounded-3xl border border-primary/30 bg-primary/10 animate-in zoom-in-90 duration-700">
        <Scissors className="size-9 text-primary" strokeWidth={1.6} />
      </span>
      <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight animate-in fade-in slide-in-from-bottom-3 duration-700">
        HEMI STUDIO
      </h1>
      <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.4em] text-primary/80">
        Members Only
      </p>
      <span className="absolute bottom-12 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="size-1.5 animate-pulse rounded-full bg-primary" /> Preparing your studio
      </span>
    </button>
  )
}

/* -------------------------------- Onboarding ------------------------------- */

function Onboarding({
  slide,
  setSlide,
  onDone,
}: {
  slide: number
  setSlide: (n: number) => void
  onDone: () => void
}) {
  const isLast = slide === slides.length - 1
  const { icon: Icon, title, body } = slides[slide]

  return (
    <div className="flex h-full flex-col px-7 pb-10 pt-16">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onDone}
          className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
        >
          Skip
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span
          key={slide}
          className="grid size-24 place-items-center rounded-[2rem] border border-primary/25 bg-primary/10 animate-in zoom-in-90 fade-in duration-500"
        >
          <Icon className="size-11 text-primary" strokeWidth={1.5} />
        </span>
        <h2
          key={`t-${slide}`}
          className="mt-8 font-serif text-3xl font-semibold text-balance animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          {title}
        </h2>
        <p className="mt-3 max-w-[16rem] leading-relaxed text-muted-foreground text-pretty">
          {body}
        </p>
      </div>

      <div className="mb-8 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === slide ? "w-6 bg-primary" : "w-1.5 bg-white/20",
            )}
          />
        ))}
      </div>

      <div className="flex items-center gap-3">
        {slide > 0 && (
          <button
            type="button"
            aria-label="Previous"
            onClick={() => setSlide(slide - 1)}
            className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-card"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => (isLast ? onDone() : setSlide(slide + 1))}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.99]"
        >
          {isLast ? "Get Started" : "Next"}
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}

/* ---------------------------------- Login ---------------------------------- */

function AuthShell({
  title,
  subtitle,
  children,
  onBack,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
  onBack?: () => void
}) {
  return (
    <div className="flex h-full flex-col px-7 pb-10 pt-16">
      {onBack ? (
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="grid size-10 place-items-center rounded-full border border-white/10 bg-card"
        >
          <ChevronLeft className="size-5" />
        </button>
      ) : (
        <span className="grid size-12 place-items-center rounded-2xl border border-primary/25 bg-primary/10">
          <Scissors className="size-5 text-primary" />
        </span>
      )}
      <h1 className="mt-6 font-serif text-3xl font-semibold text-balance">{title}</h1>
      <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">{subtitle}</p>
      <div className="mt-8 flex flex-1 flex-col">{children}</div>
    </div>
  )
}

function Field({
  icon,
  ...props
}: { icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-card px-4 py-3.5 focus-within:border-primary/60">
      <span className="text-primary">{icon}</span>
      <input
        className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        {...props}
      />
    </label>
  )
}

function Login({ onOtp, onSignup }: { onOtp: () => void; onSignup: () => void }) {
  const [phone, setPhone] = useState("")
  const valid = phone.replace(/\D/g, "").length >= 8

  return (
    <AuthShell title="Welcome back" subtitle="Sign in with the phone number linked to your membership.">
      <form
        className="flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault()
          if (valid) onOtp()
        }}
      >
        <Field
          icon={<Phone className="size-4" />}
          type="tel"
          inputMode="tel"
          placeholder="+20 100 000 0000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoFocus
        />
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-primary" />
          We&apos;ll text you a one-time code. No password needed.
        </p>

        <div className="mt-auto">
          <button
            type="submit"
            disabled={!valid}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-40"
          >
            Continue <ArrowRight className="size-4" />
          </button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            New to HEMI?{" "}
            <button
              type="button"
              onClick={onSignup}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Create an account
            </button>
          </p>
        </div>
      </form>
    </AuthShell>
  )
}

/* ---------------------------------- Signup --------------------------------- */

function Signup({ onOtp, onBack }: { onOtp: () => void; onBack: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" })
  const valid =
    form.name.trim().length > 1 && form.phone.replace(/\D/g, "").length >= 8

  return (
    <AuthShell
      title="Create account"
      subtitle="Join the studio to unlock bookings, your pass, and member perks."
      onBack={onBack}
    >
      <form
        className="flex flex-1 flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (valid) onOtp()
        }}
      >
        <Field
          icon={<User className="size-4" />}
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          autoFocus
        />
        <Field
          icon={<Phone className="size-4" />}
          type="tel"
          inputMode="tel"
          placeholder="Phone number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <Field
          icon={<Mail className="size-4" />}
          type="email"
          inputMode="email"
          placeholder="Email (optional)"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          By continuing you agree to HEMI&apos;s Membership Terms and Privacy Policy.
        </p>

        <div className="mt-auto pt-4">
          <button
            type="submit"
            disabled={!valid}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-40"
          >
            Send Verification Code <ArrowRight className="size-4" />
          </button>
        </div>
      </form>
    </AuthShell>
  )
}

/* ----------------------------------- OTP ----------------------------------- */

function Otp({
  context,
  onBack,
  onVerified,
}: {
  context: "login" | "signup"
  onBack: () => void
  onVerified: () => void
}) {
  const LENGTH = 4
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""))
  const [seconds, setSeconds] = useState(30)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    inputs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  const complete = digits.every((d) => d !== "")

  const setDigit = (i: number, value: string) => {
    const v = value.replace(/\D/g, "").slice(-1)
    const next = [...digits]
    next[i] = v
    setDigits(next)
    if (v && i < LENGTH - 1) inputs.current[i + 1]?.focus()
  }

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus()
  }

  return (
    <AuthShell
      title="Verify your number"
      subtitle={
        context === "signup"
          ? "Enter the 4-digit code we sent to confirm your new account."
          : "Enter the 4-digit code we just sent to your phone."
      }
      onBack={onBack}
    >
      <form
        className="flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault()
          if (complete) onVerified()
        }}
      >
        <div className="flex justify-center gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el
              }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              className={cn(
                "size-14 rounded-2xl border bg-card text-center font-serif text-2xl font-semibold outline-none transition-colors",
                d ? "border-primary text-primary" : "border-white/10 text-foreground",
                "focus:border-primary",
              )}
            />
          ))}
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {seconds > 0 ? (
            <>Resend code in 0:{seconds.toString().padStart(2, "0")}</>
          ) : (
            <button
              type="button"
              onClick={() => setSeconds(30)}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Resend code
            </button>
          )}
        </p>

        <div className="mt-auto">
          <button
            type="submit"
            disabled={!complete}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-40"
          >
            Verify &amp; Enter <ArrowRight className="size-4" />
          </button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Demo tip: enter any 4 digits to continue.
          </p>
        </div>
      </form>
    </AuthShell>
  )
}
