import type { Metadata } from "next";

import { PricingSection } from "@/components/public/CourseSections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Daftar lengkap paket dan harga BLAJAR.YOK — Private, Private Intensive, Semi-Private, dan Regular. Tanpa diskon palsu, harga per siswa dijelaskan dengan jelas.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-mint to-warm py-12 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold text-primary-deep shadow-soft">
            Pricing
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Pilih Paket, Sesuaikan Budget
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft sm:text-base">
            Mulai dari Rp300.000. Semua harga ditampilkan apa adanya — Semi-Private
            dihitung per siswa.
          </p>
        </div>
      </section>
      <PricingSection />
    </>
  );
}
