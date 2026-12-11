"use client"

import Link from "next/link"

import { SiteHeader } from "@/components/site-header"
import { useSession } from "@/lib/use-session"

export default function DashboardPage() {
  const { user, loading } = useSession()

  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-background px-5 py-14 text-foreground sm:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted-foreground">Your account</p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            {loading ? "Loading dashboard…" : user ? `Welcome, ${user.name}` : "Dashboard"}
          </h1>

          {loading ? (
            <div className="mt-8 h-36 rounded-2xl border border-border bg-card" />
          ) : user ? (
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  role="img"
                  aria-label={`${user.name}'s profile picture`}
                  className="size-12 rounded-full border border-border bg-muted bg-center bg-cover"
                  style={{
                    backgroundImage: `url(${JSON.stringify(
                      user.image?.trim() ? user.image : "/avatar-placeholder.svg",
                    )})`,
                  }}
                />
                <div className="min-w-0">
                  <p className="truncate font-heading text-lg font-bold">{user.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <span className="ml-auto rounded-full bg-brand-blue/10 px-2.5 py-1 text-[11px] font-semibold text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan">
                  {user.role}
                </span>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Your dashboard is ready for booking and account features.
              </p>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <p className="text-sm text-muted-foreground">Sign in to view your dashboard.</p>
              <Link
                href="/login"
                className="mt-4 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                Sign in
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
