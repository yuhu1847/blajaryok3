import type { Metadata } from "next";

import { CourseExplorer } from "@/components/shared/CourseExplorer";

export const metadata: Metadata = {
  title: "Browse Courses",
  description: "Telusuri paket kelas bahasa Inggris BLAJAR.YOK.",
};

export default function DashboardCoursesPage() {
  return (
    <section>
      <h1 className="font-heading text-2xl font-bold text-charcoal">Browse Courses</h1>
      <p className="mt-1 text-sm text-charcoal-soft">
        Cari, filter, dan urutkan semua paket kelas aktif — lalu tambahkan ke keranjang.
      </p>
      <CourseExplorer />
    </section>
  );
}
