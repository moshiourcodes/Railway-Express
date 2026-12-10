"use client"

import Image from "next/image"
import { CircleCheck } from "lucide-react"
import { motion, useReducedMotion, type Variants } from "motion/react"

import { BookingForm } from "@/components/booking-form"
import { DepartureBoard } from "@/components/departure-board"

const ease = [0.22, 1, 0.36, 1] as const

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const photoReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.3, ease } },
}

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        variants={stagger}
        className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-20 lg:pt-28"
      >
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
            className="object-cover object-[68%_center]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,30,53,0.97)_0%,rgba(16,30,53,0.9)_35%,rgba(16,30,53,0.55)_66%,rgba(16,30,53,0.32)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-navy via-navy/55 to-transparent"
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <motion.div variants={fadeUp} className="max-w-2xl">
            <h1
              id="hero-heading"
              className="font-heading text-[clamp(2.5rem,4.8vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] drop-shadow-[0_2px_18px_rgba(16,30,53,0.45)]"
            >
              Travel Smarter.
              <br />
              Travel with Confidence.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-ice/85 sm:text-lg">
              Discover convenient train journeys across Bangladesh. Search routes,
              compare fares and book your tickets effortlessly.
            </p>

            <p className="mt-5 flex items-center gap-2 text-sm text-ice/70">
              <CircleCheck
                className="size-4 shrink-0 text-brand-cyan"
                aria-hidden="true"
              />
              Search is open to everyone. Sign in only when you&apos;re ready to book.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <DepartureBoard />
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="mt-12 lg:mt-16">
          <BookingForm />
        </motion.div>
      </motion.div>
    </section>
  )
}
