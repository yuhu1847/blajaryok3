"use client";

import Link from "next/link";

import { TurtleMascot, SpeechBubble, Floating } from "@/components/shared/TurtleMascot";
import { BRAND } from "@/config/brand";

/**
 * Shared split shell for the auth pages: illustration side + form side.
 */
export function AuthShell({
  children,
  title,
  subtitle,
  bubbleText = "Hi!",
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  bubbleText?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-warm">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        {/* Illustration side */}
        <div className="relative hidden items-center justify-center overflow-hidden bg-gradient-to-br from-mint via-[#e2f1e5] to-warm lg:flex">
          <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative flex max-w-md flex-col items-center px-8 text-center">
            <Floating duration={3.6} className="relative">
              <TurtleMascot size={280} />
              <SpeechBubble
                text={bubbleText}
                className="absolute -right-6 -top-4 w-28"
                flip
              />
            </Floating>
            <h2 className="mt-6 font-heading text-2xl font-bold text-charcoal">
              {BRAND.tagline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              {BRAND.supportingTagline} — mari mulai perjalanan bahasa Inggrismu
              bersama BLAJAR.YOK.
            </p>
          </div>
        </div>

        {/* Form side */}
        <div className="flex items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-6 flex justify-center lg:hidden">
              <TurtleMascot size={120} />
            </div>
            <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card sm:p-8">
              <h1 className="font-heading text-2xl font-bold text-charcoal">{title}</h1>
              <p className="mt-1.5 text-sm text-charcoal-soft">{subtitle}</p>
              <div className="mt-6">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AuthError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-coral/50 bg-coral/10 px-4 py-3 text-sm font-medium text-coral-deep"
    >
      {message}
    </div>
  );
}

export function AuthSwitch({ text, href, linkText }: { text: string; href: string; linkText: string }) {
  return (
    <p className="text-center text-sm text-charcoal-soft">
      {text}{" "}
      <Link href={href} className="font-bold text-primary-deep hover:underline">
        {linkText}
      </Link>
    </p>
  );
}
