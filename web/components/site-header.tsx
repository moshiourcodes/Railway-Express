"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LogOut, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type Variants,
} from "motion/react"

import { cn } from "@/lib/utils"
import { useSession, type SessionUser } from "@/lib/use-session"

const navigation = [
  { label: "Home", href: "/" },
  { label: "Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
  { label: "About Us ", href: "/about" },
]

const linkFocus =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"

const navStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

const navItem: Variants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

function RailMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M8 3.5v17M16 3.5v17"
        stroke="var(--color-brand-cyan)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 8h15M4.5 16h15"
        stroke="var(--color-foreground)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  )
}

function Avatar({ user }: { user: SessionUser }) {
  const src = user.image?.trim() ? user.image : "/avatar-placeholder.svg"

  return (
    <span
      role="img"
      aria-label={`${user.name}'s profile picture`}
      className="size-9 shrink-0 rounded-full border border-border bg-muted bg-center bg-cover"
      style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
    />
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, loading, signOut } = useSession()
  const reduceMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    const signedOut = await signOut()
    setSigningOut(false)
    setMenuOpen(false)

    if (signedOut && pathname.startsWith("/dashboard")) {
      router.push("/")
    } else {
      router.refresh()
    }
  }

  useMotionValueEvent(scrollY, "change", (value) => {
    const next = value > 8
    setScrolled((current) => (current === next ? current : next))
  })

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false)
      }
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [])

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border bg-card"
      animate={
        reduceMotion
          ? undefined
          : {
              boxShadow: scrolled
                ? "0 12px 30px -24px rgba(0,0,0,0.6)"
                : "0 0 0 0 rgba(0,0,0,0)",
            }
      }
      transition={{ duration: 0.3 }}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Railway Express home"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "flex items-center gap-3 rounded-md",
            linkFocus,
          )}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-tile shadow-[0_6px_14px_-8px_rgba(0,0,0,0.9)]">
            <RailMark />
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-[15px] font-extrabold leading-none tracking-[-0.02em] text-foreground">
              RAILWAY
            </span>
            <span className="mt-1.25 text-[9px] font-bold leading-none tracking-[0.3em] text-brand-blue">
              EXPRESS
            </span>
          </span>
        </Link>

        <motion.nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={navStagger}
        >
          {navigation.map(({ label, href }) => {
            const active = pathname === href

            return (
              <motion.div
                key={href}
                variants={navItem}
                onMouseEnter={() => setHoveredHref(href)}
                onMouseLeave={() => setHoveredHref(null)}
                onFocus={() => setHoveredHref(href)}
                onBlur={() => setHoveredHref(null)}
                className="relative"
              >
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    linkFocus,
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </Link>
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-px h-0.5 origin-left rounded-full bg-brand-cyan"
                  initial={false}
                  animate={{ scaleX: active || hoveredHref === href ? 1 : 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </motion.div>
            )
          })}
        </motion.nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {loading ? (
            <span aria-hidden="true" className="size-9 rounded-full bg-muted" />
          ) : user ? (
            <>
              <span className="flex items-center gap-2 rounded-lg border border-border py-1.5 pl-1.5 pr-3">
                <Avatar user={user} />
                <span className="hidden max-w-24 truncate text-sm font-semibold text-foreground lg:inline">
                  {user.name}
                </span>
              </span>
              <Link
                href="/dashboard"
                className={cn(
                  "rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-ring/40 hover:bg-muted",
                  linkFocus,
                )}
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                aria-label="Sign out"
                title="Sign out"
                className={cn(
                  "grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-brand-cyan disabled:opacity-60",
                  linkFocus,
                )}
              >
                <LogOut className="size-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(
                  "rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-ring/40 hover:bg-muted",
                  linkFocus,
                )}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className={cn(
                  "rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
                  linkFocus,
                )}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className={cn(
            "grid size-10 place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted md:hidden",
            linkFocus,
          )}
        >
          {menuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-card px-5 pb-5 pt-2 shadow-[0_18px_30px_-24px_rgba(0,0,0,0.7)] md:hidden"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={navStagger}
        >
          <motion.ul>
            {navigation.map(({ label, href }) => {
              const active = pathname === href

              return (
                <motion.li key={href} variants={navItem}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center border-l-2 py-3 text-sm font-medium transition-colors",
                      linkFocus,
                      active
                        ? "border-brand-cyan pl-3 text-foreground"
                        : "border-transparent pl-3 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </motion.li>
              )
            })}
          </motion.ul>
          {user ? (
            <div className="mt-3 flex items-center gap-3 border-t border-border pt-4">
              <Avatar user={user} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-foreground">
                  {user.name}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
              </span>
            </div>
          ) : null}

          <div className="mt-3 grid grid-cols-[auto_1fr_1fr] gap-3 border-t border-border pt-4">
            <ThemeToggle />
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-lg border border-border py-2.5 text-center text-sm font-semibold text-foreground transition-colors hover:bg-muted",
                    linkFocus,
                  )}
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className={cn(
                    "rounded-lg bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60",
                    linkFocus,
                  )}
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-lg border border-border py-2.5 text-center text-sm font-semibold text-foreground transition-colors hover:bg-muted",
                    linkFocus,
                  )}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-lg bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
                    linkFocus,
                  )}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </motion.nav>
      ) : null}

      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand-cyan"
        style={{ scaleX: scrollYProgress }}
      />
    </motion.header>
  )
}
