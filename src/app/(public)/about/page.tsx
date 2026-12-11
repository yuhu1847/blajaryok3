import type { Metadata } from "next";
import Link from "next/link";

import { AboutSection, ProcessSection, WhyChooseUsSection } from "@/components/public/Sections";
import { TestimonialsSection } from "@/components/public/Social";
import { buttonClasses } from "@/components/shared/styles";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Kenalan dengan BLAJAR.YOK — platform belajar bahasa Inggris yang fleksibel, ramah, dan menyenangkan untuk pelajar, mahasiswa, fresh graduate, hingga young professional.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-mint to-warm py-14 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold text-primary-deep shadow-soft">
            About BLAJAR.YOK
          </span>
          <h1 className="text-balance mt-4 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Belajar English, Grow with Confidence!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft sm:text-base">
            Kami percaya setiap orang memiliki kecepatan belajar yang berbeda — dan
            setiap proses kecil adalah bagian dari kemajuan.
          </p>
        </div>
      </section>

      <AboutSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />

      <section className="bg-gradient-to-b from-warm to-mint py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-charcoal">
            Siap mulai perjalananmu?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-charcoal-soft">
            Buat akun gratis, pilih paket kelas, dan pantau pendaftaranmu langsung
            dari dashboard.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className={buttonClasses("primary", "lg")}>
              Join BLAJAR.YOK
            </Link>
            <Link href="/courses" className={buttonClasses("outline", "lg")}>
              Explore Our Programs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
