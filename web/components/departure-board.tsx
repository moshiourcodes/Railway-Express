"use client"

import { motion, useReducedMotion } from "motion/react"

const departures = [
  {
    time: "08:30",
    destination: "Chattogram",
    train: "Dhaka Express",
    platform: "04",
    status: "On time",
    boarding: false,
  },
  {
    time: "11:15",
    destination: "Sylhet",
    train: "Sylhet Mail",
    platform: "02",
    status: "Boarding",
    boarding: true,
  },
  {
    time: "18:00",
    destination: "Rajshahi",
    train: "Rajshahi Express",
    platform: "07",
    status: "On time",
    boarding: false,
  },
]

export function DepartureBoard() {
  const reduceMotion = useReducedMotion()

  return (
    <aside
      aria-hidden="true"
      className="hidden w-full overflow-hidden rounded-2xl border border-border/50 bg-board/70 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:block"
    >
      <div className="px-5 pb-3 pt-4">
        <svg
          viewBox="0 0 300 52"
          className="h-13 w-full"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M10 34 C 96 34, 112 10, 290 10"
            stroke="var(--color-brand-cyan)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx="10" cy="34" r="4" fill="var(--color-foreground)" />
          <circle cx="290" cy="10" r="4" fill="var(--color-brand-cyan)" />
          <text
            x="10"
            y="50"
            fill="var(--color-muted-foreground)"
            opacity="0.6"
            fontSize="10"
          >
            Dhaka
          </text>
          <text
            x="290"
            y="26"
            textAnchor="end"
            fill="var(--color-muted-foreground)"
            opacity="0.6"
            fontSize="10"
          >
            Chattogram
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between border-y border-border/50 px-5 py-3.5">
        <span className="font-heading text-[13px] font-bold tracking-[0.12em] text-white">
          DEPARTURES
        </span>
        <span className="flex items-center gap-2 text-[11px] text-white/60">
          <span className="size-1.5 rounded-full bg-brand-cyan shadow-[0_0_0_3px_rgba(33,184,207,0.15)]" />
          Dhaka
        </span>
      </div>

      <div className="grid grid-cols-[58px_minmax(0,1fr)_72px] gap-2 border-b border-border/50 px-5 py-2.5 text-[10px] font-semibold tracking-[0.12em] text-white/40">
        <span>TIME</span>
        <span>DESTINATION</span>
        <span className="text-right">PF</span>
      </div>

      <ul>
        {departures.map((departure) => (
          <li
            key={departure.train}
            className="grid grid-cols-[58px_minmax(0,1fr)_72px] items-center gap-2 border-b border-border/30 px-5 py-3.5 last:border-b-0"
          >
            <span className="font-mono text-[15px] font-semibold tabular-nums text-white">
              {departure.time}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-white/90">
                {departure.destination}
              </span>
              <span className="block truncate text-[11px] text-white/45">
                {departure.train}
              </span>
            </span>
            <span className="text-right">
              <span className="block font-mono text-sm tabular-nums text-white/80">
                {departure.platform}
              </span>
              <span className="mt-1 flex items-center justify-end gap-1.5 text-[10px] font-medium text-white/65">
                <span
                  className={
                    departure.boarding
                      ? "size-1.5 rounded-full bg-brand-cyan"
                      : "size-1.5 rounded-full bg-success"
                  }
                />
                {departure.status}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-border/50 px-5 py-3 font-mono text-[10px] tracking-[0.08em] text-white/40">
        <span>LOCAL TIME</span>
        <span>ASIA/DHAKA</span>
      </div>
    </aside>
  )
}
