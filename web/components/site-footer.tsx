import Link from "next/link"

type FooterItem = {
  label: string
  href?: string
}

const quickLinks: FooterItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us" },
  { label: "Train Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
  { label: "Contact" },
]

const passengerServices: FooterItem[] = [
  { label: "Search Trains", href: "/" },
  { label: "Booking Guide" },
  { label: "Payment Information" },
  { label: "Ticket Cancellation" },
  { label: "FAQs" },
]

const supportAndLegal: FooterItem[] = [
  { label: "Help Center" },
  { label: "Contact Support" },
  { label: "Privacy Policy" },
  { label: "Terms & Conditions" },
]

const popularRoutes = [
  "Dhaka → Chattogram",
  "Dhaka → Sylhet",
  "Dhaka → Rajshahi",
  "Dhaka → Khulna",
]

const dotPositions = [6, 27, 49, 71, 94]

const linkClass =
  "text-sm text-footer-muted transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-footer"

function RailMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 3.5v17M16 3.5v17"
        stroke="var(--color-brand-cyan)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 8h15M4.5 16h15"
        stroke="var(--color-footer-foreground)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FooterColumn({
  title,
  items,
  className,
}: {
  title: string
  items: FooterItem[]
  className?: string
}) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="font-heading text-sm font-bold text-footer-foreground">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Link href={href} className={linkClass}>
                {label}
              </Link>
            ) : (
              <span className="text-sm text-footer-muted">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-6 lg:px-8 lg:pb-12 lg:pt-18">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-footer-border bg-footer-foreground/5">
                <RailMark />
              </span>
              <span className="font-heading text-lg font-extrabold tracking-[-0.02em] text-footer-foreground">
                Railway Express
              </span>
            </div>

            <p className="mt-6 flex items-center gap-2.5 font-heading text-base font-semibold text-footer-foreground">
              <span aria-hidden="true" className="h-3.5 w-0.5 rounded-full bg-brand-blue" />
              Your journey, simplified.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-footer-muted">
              Discover routes, compare fares and book train tickets across Bangladesh.
            </p>
          </div>

          <FooterColumn
            title="Quick Links"
            items={quickLinks}
            className="lg:col-span-2"
          />
          <FooterColumn
            title="Passenger Services"
            items={passengerServices}
            className="lg:col-span-2"
          />

          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold text-footer-foreground">Popular Routes</h2>
            <ul className="mt-4 space-y-3">
              {popularRoutes.map((route) => (
                <li
                  key={route}
                  className="flex items-center gap-2.5 text-sm text-footer-muted"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full border border-brand-cyan/70"
                  />
                  {route}
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn
            title="Support & Legal"
            items={supportAndLegal}
            className="lg:col-span-2"
          />
        </div>

        <div aria-hidden="true" className="relative mt-12 h-px bg-brand-cyan/35">
          {dotPositions.map((position) => (
            <span
              key={position}
              className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-cyan bg-footer"
              style={{ left: `${position}%` }}
            />
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-4 text-xs text-footer-muted lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Railway Express. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
          </div>
          <p className="text-footer-muted/80">Made for journeys across Bangladesh</p>
        </div>
      </div>
    </footer>
  )
}
