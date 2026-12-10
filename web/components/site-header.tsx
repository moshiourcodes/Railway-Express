"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const navigation = [
  { label: "Home", href: "/" },
  { label: "Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
]

const linkFocus =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"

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
        stroke="#21B8CF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 8h15M4.5 16h15"
        stroke="#F5F8FC"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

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
    <header className="sticky top-0 z-50 border-b border-[#DDE5EF] bg-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Railway Express home"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "flex items-center gap-3 rounded-md",
            linkFocus,
          )}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-navy shadow-[0_6px_14px_-8px_rgba(16,30,53,0.9)]">
            <RailMark />
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-[15px] font-extrabold leading-none tracking-[-0.02em] text-navy">
              RAILWAY
            </span>
            <span className="mt-[5px] text-[9px] font-bold leading-none tracking-[0.3em] text-brand-blue">
              EXPRESS
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map(({ label, href }) => {
            const active = pathname === href

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  linkFocus,
                  active ? "text-navy" : "text-slate-ink hover:text-navy",
                )}
              >
                {label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-brand-cyan"
                  />
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className={cn(
              "rounded-lg border border-[#DDE5EF] px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy/25 hover:bg-ice",
              linkFocus,
            )}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className={cn(
              "rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1B2F52]",
              linkFocus,
            )}
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className={cn(
            "grid size-10 place-items-center rounded-lg border border-[#DDE5EF] text-navy transition-colors hover:bg-ice md:hidden",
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
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-[#DDE5EF] bg-white px-5 pb-5 pt-2 shadow-[0_18px_30px_-24px_rgba(16,30,53,0.7)] md:hidden"
        >
          <ul>
            {navigation.map(({ label, href }) => {
              const active = pathname === href

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center border-l-2 py-3 text-sm font-medium transition-colors",
                      linkFocus,
                      active
                        ? "border-brand-cyan pl-3 text-navy"
                        : "border-transparent pl-3 text-slate-ink hover:text-navy",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#EDF1F6] pt-4">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className={cn(
                "rounded-lg border border-[#DDE5EF] py-2.5 text-center text-sm font-semibold text-navy transition-colors hover:bg-ice",
                linkFocus,
              )}
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className={cn(
                "rounded-lg bg-navy py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1B2F52]",
                linkFocus,
              )}
            >
              Sign Up
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
