"use client"

import { useState, type FormEvent } from "react"
import {
  ArrowLeftRight,
  ArrowUpDown,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  Search,
  TrainFront,
  Users,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const stations = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Rangpur",
  "Barishal",
  "Mymensingh",
  "Comilla",
]

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const fieldClass =
  "relative flex min-h-[76px] w-full flex-col justify-center rounded-xl border border-border bg-ice px-4 py-2.5 transition-colors focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/20"
const labelClass =
  "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
const controlClass =
  "w-full appearance-none bg-transparent pr-6 font-heading text-[15px] font-bold text-foreground outline-none"

function readableDate(value: string) {
  const [year, month, day] = value.split("-")
  const monthName = months[Number(month) - 1]

  return monthName ? `${Number(day)} ${monthName} ${year}` : value
}

export function BookingForm() {
  const reduceMotion = useReducedMotion()
  const [origin, setOrigin] = useState("Dhaka")
  const [destination, setDestination] = useState("Chattogram")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [summary, setSummary] = useState("")
  const [swapped, setSwapped] = useState(false)

  function swapStations() {
    setOrigin(destination)
    setDestination(origin)
    setSwapped((value) => !value)
    setSummary("")
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const count = Number(passengers)
    setSummary(
      `Ready to search: ${origin} to ${destination} on ${readableDate(date)} for ${count} ${count === 1 ? "passenger" : "passengers"}.`,
    )
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-card p-4 shadow-[0_35px_70px_-45px_rgba(0,0,0,0.85)] sm:p-5 lg:p-6"
      >
        <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-end">
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
            <div className={fieldClass}>
              <label htmlFor="origin" className={labelClass}>
                <TrainFront className="size-3.5 text-brand-blue" aria-hidden="true" />
                From
              </label>
              <div className="relative mt-1">
                <select
                  id="origin"
                  name="origin"
                  value={origin}
                  onChange={(event) => {
                    setOrigin(event.target.value)
                    setSummary("")
                  }}
                  required
                  className={controlClass}
                >
                  {stations.map((station) => (
                    <option key={station} value={station}>
                      {station}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>

            <motion.button
              type="button"
              onClick={swapStations}
              aria-label="Swap origin and destination"
              title="Swap origin and destination"
              animate={{ rotate: swapped ? 180 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
              whileHover={reduceMotion ? undefined : { scale: 1.08 }}
              whileTap={reduceMotion ? undefined : { scale: 0.92 }}
              className="grid size-10 place-items-center justify-self-start rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:justify-self-center"
            >
              <ArrowUpDown className="size-4.5 sm:hidden" aria-hidden="true" />
              <ArrowLeftRight className="hidden size-4.5 sm:block" aria-hidden="true" />
            </motion.button>

            <div className={fieldClass}>
              <label htmlFor="destination" className={labelClass}>
                <MapPin className="size-3.5 text-brand-blue" aria-hidden="true" />
                To
              </label>
              <div className="relative mt-1">
                <select
                  id="destination"
                  name="destination"
                  value={destination}
                  onChange={(event) => {
                    setDestination(event.target.value)
                    setSummary("")
                  }}
                  required
                  className={controlClass}
                >
                  {stations.map((station) => (
                    <option key={station} value={station}>
                      {station}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className={fieldClass}>
            <label htmlFor="departure-date" className={labelClass}>
              <CalendarDays className="size-3.5 text-brand-blue" aria-hidden="true" />
              Journey Date
            </label>
            <input
              id="departure-date"
              name="departureDate"
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value)
                setSummary("")
              }}
              required
              className={cn(
                controlClass,
                "mt-1.5 pr-0 scheme-light dark:scheme-dark",
              )}
            />
          </div>

          <div className={fieldClass}>
            <label htmlFor="passengers" className={labelClass}>
              <Users className="size-3.5 text-brand-blue" aria-hidden="true" />
              Passengers
            </label>
            <div className="relative mt-1">
              <select
                id="passengers"
                name="passengers"
                value={passengers}
                onChange={(event) => {
                  setPassengers(event.target.value)
                  setSummary("")
                }}
                className={controlClass}
              >
                {Array.from({ length: 6 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "passenger" : "passengers"}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={reduceMotion ? undefined : { scale: 1.015 }}
            whileTap={reduceMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.16 }}
            className="flex h-19 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-8 font-heading text-[15px] font-bold text-primary-foreground shadow-[0_14px_28px_-16px_rgba(37,99,235,0.95)] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 lg:min-w-47.5"
          >
            <Search className="size-4.5" aria-hidden="true" />
            Search Trains
          </motion.button>
        </div>
      </form>

      <div aria-live="polite" className="min-h-6">
        {summary ? (
          <p className="mt-3 flex items-start gap-2 text-sm text-white/85">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-cyan" aria-hidden="true" />
            {summary}
          </p>
        ) : null}
      </div>
    </div>
  )
}
