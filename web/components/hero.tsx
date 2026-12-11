"use client"

import { useRef } from "react"
import Image from "next/image"
import { CircleCheck } from "lucide-react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react"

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
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-hero text-white"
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
          className="absolute inset-x-0 -top-12 -bottom-12 -z-20"
          style={reduceMotion ? undefined : { y: imageY }}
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
          className="hero-overlay pointer-events-none absolute inset-0 -z-10"
        />
        <div
          aria-hidden="true"
          className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3"
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <motion.div variants={fadeUp} className="max-w-2xl">
            <h1
              id="hero-heading"
              className="font-heading text-[clamp(2.5rem,4.8vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]"
            >
              Travel Smarter.
              <br />
              Travel with Confidence.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
              Discover convenient train journeys across Bangladesh. Search routes,
              compare fares and book your tickets effortlessly.
            </p>

            <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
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
