"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import { motion, useReducedMotion, type Variants } from "motion/react"

const ease = [0.22, 1, 0.36, 1] as const

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
}

const photoReveal: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.2, ease } },
}

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease },
  },
}

const stationDots = [8, 31, 55, 79, 95]

function RailMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 3.5v17M16 3.5v17"
        stroke="#21B8CF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 8h15M4.5 16h15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function SignUpPage() {
  const reduceMotion = useReducedMotion()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState("")
  const [statusType, setStatusType] = useState<"success" | "error" | "">("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    }

    setSubmitting(true)
    setStatus("")
    setStatusType("")

    try {
      const response = await fetch("/api/auth/sign-up/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        const message =
          typeof data.message === "string"
            ? data.message
            : "Could not create your account. Please try again."
        setStatus(message)
        setStatusType("error")
        return
      }

      setStatus("Account created. You are signed in as a passenger.")
      setStatusType("success")
      router.refresh()
    } catch {
      setStatus("Could not reach the server. Please try again.")
      setStatusType("error")
    } finally {
      setSubmitting(false)
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-ice px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
  const labelClass = "block text-sm font-medium text-foreground"

  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-hero text-white">
      <motion.div
        variants={photoReveal}
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <Image
          src="/hero-train.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </motion.div>
      <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-black/55 to-transparent"
      />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        variants={stagger}
        className="relative mx-auto flex min-h-svh max-w-7xl flex-col gap-12 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-16"
      >
        <motion.div variants={fadeUp} className="max-w-xl">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[10px] border border-white/10 bg-white/10 text-white">
              <RailMark />
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-[15px] font-extrabold leading-none tracking-[-0.02em]">
                RAILWAY
              </span>
              <span className="mt-1 text-[9px] font-bold leading-none tracking-[0.3em] text-brand-cyan">
                EXPRESS
              </span>
            </span>
          </div>

          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>

          <h1 className="mt-6 font-heading text-[clamp(2.75rem,5.2vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.04em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            Start your journey here.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/80">
            Create a passenger account to book tickets, pay securely and keep every
            journey across Bangladesh in one place.
          </p>

          <div aria-hidden="true" className="relative mt-10 max-w-md h-px bg-brand-cyan/35">
            {stationDots.map((position) => (
              <span
                key={position}
                className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-cyan bg-hero"
                style={{ left: `${position}%` }}
              />
            ))}
          </div>
        </motion.div>

        <motion.div variants={cardReveal} className="w-full max-w-md shrink-0">
          <div className="rounded-3xl border border-border bg-card p-6 text-foreground shadow-[0_40px_80px_-40px_rgba(0,0,0,0.65)] sm:p-8">
            <div className="mb-6">
              <span className="inline-flex rounded-full bg-brand-blue/10 px-2.5 py-1 text-[11px] font-semibold text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan">
                Passenger
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.03em]">
                Create your account
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Register to search, book and manage your tickets.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className={`mt-2 ${fieldClass}`}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={`mt-2 ${fieldClass}`}
                />
              </div>

              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    placeholder="Create a password"
                    className={`${fieldClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                At least 8 characters. New accounts are created with the Passenger role.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-primary px-6 py-3 font-heading text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Creating account…" : "Create account"}
              </button>
            </form>

            <div aria-live="polite" className="min-h-6">
              {status ? (
                <p
                  role={statusType === "error" ? "alert" : undefined}
                  className={`mt-3 flex items-start gap-2 text-sm ${
                    statusType === "error" ? "text-destructive" : "text-muted-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                      statusType === "error" ? "bg-destructive" : "bg-brand-cyan"
                    }`}
                  />
                  {status}
                </p>
              ) : null}
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-brand-blue transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  )
}
