"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles as SparklesIcon } from "lucide-react";

import {
  BookStack,
  Floating,
  SpeechBubble,
  Sparkle,
  TurtleMascot,
} from "@/components/shared/TurtleMascot";
import { buttonClasses } from "@/components/shared/ui";
import { useSettings } from "@/lib/storage/hooks";

export function Hero() {
  const settings = useSettings();
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: "easeOut" as const },
        };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint via-warm to-warm">
      <div className="bg-dots absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-soft/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sunny/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary-soft bg-white/80 px-4 py-1.5 text-xs font-bold text-primary-deep shadow-soft"
          >
            <SparklesIcon className="h-3.5 w-3.5 text-sunny-deep" />
            {settings.mainTagline}
          </motion.span>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-balance mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal sm:text-4xl xl:text-5xl"
          >
            {settings.heroHeadline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal-soft sm:text-base lg:mx-0"
          >
            {settings.heroDescription}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <a href="#programs" className={buttonClasses("primary", "lg")}>
              Explore Our Programs
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/register" className={buttonClasses("outline", "lg")}>
              Join BLAJAR.YOK
            </a>
          </motion.div>

          <motion.dl
            {...fadeUp(0.32)}
            className="mt-10 flex items-center justify-center gap-6 sm:gap-10 lg:justify-start"
          >
            {[
              { value: "3", label: "Program Types" },
              { value: "7", label: "Learning Areas" },
              { value: "10–20x", label: "Meetings per Package" },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-2xl font-bold text-primary-deep">
                  {stat.value}
                </dd>
                <dd className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-charcoal-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Mascot illustration */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto h-[320px] w-full max-w-md sm:h-[420px]"
          aria-hidden="true"
        >
          <Floating duration={4} distance={10} className="absolute inset-0 flex items-center justify-center">
            <TurtleMascot size={300} className="drop-shadow-xl sm:hidden" />
            <TurtleMascot size={360} className="hidden drop-shadow-xl sm:block" />
          </Floating>

          <Floating delay={0.4} duration={3} className="absolute -left-2 top-2 sm:left-2">
            <SpeechBubble text="Hello!" className="w-24 sm:w-28" />
          </Floating>

          <Floating delay={0.9} duration={3.6} className="absolute bottom-2 left-2 sm:left-6">
            <BookStack className="w-24 sm:w-28" />
          </Floating>

          <Floating delay={0.2} duration={2.6} className="absolute right-4 top-6">
            <Sparkle className="h-7 w-7" />
          </Floating>
          <Floating delay={1.2} duration={3.2} className="absolute right-10 bottom-16">
            <Sparkle className="h-5 w-5" color="#E99B80" />
          </Floating>
          <Floating delay={0.6} duration={2.8} className="absolute left-14 top-24">
            <Sparkle className="h-4 w-4" color="#438B62" />
          </Floating>
        </motion.div>
      </div>

      <svg
        viewBox="0 0 1440 60"
        className="relative block w-full text-white"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,32 C240,64 480,0 720,16 C960,32 1200,58 1440,28 L1440,60 L0,60 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
