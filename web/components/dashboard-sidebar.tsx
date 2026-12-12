"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ClipboardList,
  LayoutDashboard,
  TrainFront,
  UsersRound,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type DashboardItem = {
  label: string
  href?: string
  icon: LucideIcon
}

const items: DashboardItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users & Roles", href: "/dashboard/users", icon: UsersRound },
  { label: "Trains", icon: TrainFront },
  { label: "Bookings", icon: ClipboardList },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="lg:w-56 lg:shrink-0">
      <p className="mb-4 font-heading text-sm font-bold text-foreground lg:px-3">
        Workspace
      </p>
      <nav
        aria-label="Dashboard"
        className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
      >
        {items.map(({ label, href, icon: Icon }) => {
          const active = href ? pathname === href : false

          if (!href) {
            return (
              <span
                key={label}
                aria-disabled="true"
                className="flex shrink-0 items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm text-muted-foreground/60 lg:w-full"
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
                <span className="ml-auto text-[10px] uppercase tracking-wider text-muted-foreground/50">
                  Soon
                </span>
              </span>
            )
          }

          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan lg:w-full",
                active
                  ? "border-border bg-card text-foreground"
                  : "border-transparent text-muted-foreground hover:bg-card hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
              {active ? (
                <span
                  aria-hidden="true"
                  className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan"
                />
              ) : null}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
