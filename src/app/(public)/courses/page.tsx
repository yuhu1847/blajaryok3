import type { Metadata } from "next";

import { CourseExplorer } from "@/components/shared/CourseExplorer";

export const metadata: Metadata = {
  title: "Programs & Courses",
  description:
    "Telusuri semua paket kelas BLAJAR.YOK: Private, Semi-Private, dan Regular. Cari, filter, dan urutkan sesuai kebutuhanmu.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <section className="bg-warm py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-primary-deep">
            Programs
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Find Your Best Learning Style!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-soft sm:text-base">
            Semua paket aktif ditampilkan di sini. Gunakan pencarian dan filter untuk
            menemukan kelas yang paling pas.
          </p>
        </div>
        <CourseExplorer />
      </div>
    </section>
  );
}
