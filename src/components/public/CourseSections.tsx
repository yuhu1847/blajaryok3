"use client";

import { ShoppingCart, UserRound, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { CourseDetailsModal } from "@/components/shared/CourseCard";
import { Reveal } from "@/components/public/Sections";
import { SectionHeading, Badge, Button, buttonClasses } from "@/components/shared/ui";
import { useAddToCart } from "@/lib/cart/use-add-to-cart";
import { capacityShort, formatIDR } from "@/lib/format";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Course, CourseType } from "@/types";

/* ── Programs: three category cards ────────────────────────── */

const CATEGORY_CONTENT: Record<
  CourseType,
  { title: string; icon: typeof UserRound; description: string; features: string[] }
> = {
  private: {
    title: "Private Class",
    icon: UserRound,
    description: "Belajar lebih fokus dengan pendampingan tutor secara personal.",
    features: [
      "1 student",
      "Personalized learning",
      "Individual attention",
      "Flexible learning focus",
    ],
  },
  "semi-private": {
    title: "Semi-Private Class",
    icon: Users,
    description: "Belajar bersama teman dalam kelompok kecil dengan suasana interaktif.",
    features: [
      "2–3 students",
      "Collaborative learning",
      "Interactive practice",
      "Focused group learning",
    ],
  },
  regular: {
    title: "Regular Class",
    icon: UsersRound,
    description: "Belajar bersama teman baru, berlatih bersama, dan berkembang bersama.",
    features: [
      "5–7 students",
      "Group learning",
      "Interactive discussion",
      "Collaborative activities",
    ],
  },
};

const CATEGORY_ORDER: CourseType[] = ["private", "semi-private", "regular"];

export function ProgramsSection() {
  const mounted = useMounted();
  const courses = useDbCollection<Course>("courses", []);
  const addToCart = useAddToCart();
  const [detailsCourse, setDetailsCourse] = useState<Course | null>(null);

  const categories = useMemo(() => {
    return CATEGORY_ORDER.map((type) => {
      const active = courses
        .filter((c) => c.type === type && c.status === "active")
        .sort((a, b) => a.price - b.price);
      const rep = active[0] ?? null;
      const hasAlternatives = active.length > 1;
      return { type, rep, hasAlternatives };
    });
  }, [courses]);

  return (
    <section id="programs" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Course Programs"
            title="Find Your Best Learning Style!"
            description="Tiga gaya belajar — pilih yang paling nyaman buatmu. Semua paket bisa ditinjau detailnya sebelum masuk keranjang."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {categories.map(({ type, rep, hasAlternatives }, i) => {
            const content = CATEGORY_CONTENT[type];
            const Icon = content.icon;
            return (
              <Reveal key={type} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-xl2 border border-mint-deep bg-warm p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-charcoal">
                      {content.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                    {content.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {content.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-charcoal-soft">
                        <span className="h-1.5 w-1.5 rounded-full bg-sunny" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex-1" />

                  {rep ? (
                    <>
                      <div className="rounded-xl bg-mint px-4 py-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-primary-deep/80">
                          {hasAlternatives ? "Starting from" : "Price"}
                        </p>
                        <p className="font-heading text-xl font-bold text-primary-deep">
                          {formatIDR(rep.price)}
                          <span className="text-xs font-medium text-charcoal-soft">
                            {" "}
                            / {rep.meetings} meetings{type === "semi-private" ? " / student" : ""}
                          </span>
                        </p>
                      </div>
                      {hasAlternatives && (
                        <p className="mt-1.5 text-[11px] text-charcoal-soft">
                          Paket lain dengan durasi berbeda juga tersedia — lihat{" "}
                          <Link href="/pricing" className="font-semibold text-primary underline underline-offset-2">
                            Pricing
                          </Link>
                          .
                        </p>
                      )}
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDetailsCourse(rep)}
                        >
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => addToCart(rep.id, rep.name)}
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add to Cart
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-xl bg-mint px-4 py-3 text-sm text-charcoal-soft">
                      {mounted
                        ? "Paket untuk kategori ini belum tersedia."
                        : "Memuat paket..."}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-sm text-charcoal-soft">
            Mau membandingkan semua paket sekaligus?{" "}
            <Link href="/pricing" className="font-semibold text-primary-deep underline underline-offset-2">
              Lihat tabel pricing lengkap
            </Link>
          </p>
        </Reveal>
      </div>

      <CourseDetailsModal
        course={detailsCourse}
        open={detailsCourse !== null}
        onClose={() => setDetailsCourse(null)}
      />
    </section>
  );
}

/* ── Pricing: complete package table ───────────────────────── */

export function PricingSection() {
  const mounted = useMounted();
  const courses = useDbCollection<Course>("courses", []);
  const addToCart = useAddToCart();
  const [detailsCourse, setDetailsCourse] = useState<Course | null>(null);

  const packages = useMemo(() => {
    const order: CourseType[] = ["private", "semi-private", "regular"];
    return courses
      .filter((c) => c.status === "active")
      .sort(
        (a, b) =>
          order.indexOf(a.type) - order.indexOf(b.type) || a.meetings - b.meetings,
      );
  }, [courses]);

  return (
    <section id="pricing" className="scroll-mt-20 bg-warm py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Harga Transparan, Tanpa Diskon Palsu"
            description="Harga yang kamu lihat adalah harga yang kamu bayar. Paket Semi-Private dihitung per siswa."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card">
            {/* Desktop table */}
            <table className="hidden w-full text-left md:table">
              <thead>
                <tr className="border-b border-mint-deep bg-mint text-xs uppercase tracking-wide text-primary-deep">
                  <th className="px-5 py-3.5 font-bold">Package</th>
                  <th className="px-5 py-3.5 font-bold">Students</th>
                  <th className="px-5 py-3.5 font-bold">Meetings</th>
                  <th className="px-5 py-3.5 font-bold">Price</th>
                  <th className="px-5 py-3.5 text-right font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((course) => (
                  <tr
                    key={course.id}
                    className="border-b border-mint transition last:border-0 hover:bg-warm"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-charcoal">{course.name}</p>
                      <p className="mt-0.5 text-xs capitalize text-charcoal-soft">
                        {course.type.replace("-", " ")} class
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-charcoal-soft">
                      {capacityShort(course.type, course.maxStudents)}
                    </td>
                    <td className="px-5 py-4 text-sm text-charcoal-soft">{course.meetings}x</td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-primary-deep">
                        {formatIDR(course.price)}
                      </p>
                      {course.type === "semi-private" && (
                        <p className="text-[11px] font-medium text-coral-deep">per student</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDetailsCourse(course)}
                        >
                          Details
                        </Button>
                        <Button size="sm" onClick={() => addToCart(course.id, course.name)}>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!mounted && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-charcoal-soft">
                      Memuat daftar harga...
                    </td>
                  </tr>
                )}
                {mounted && packages.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-charcoal-soft">
                      Belum ada paket aktif. Paket dapat ditambahkan lewat admin dashboard.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Mobile cards */}
            <div className="divide-y divide-mint md:hidden">
              {packages.map((course) => (
                <div key={course.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-charcoal">{course.name}</p>
                      <p className="mt-0.5 text-xs text-charcoal-soft">
                        {capacityShort(course.type, course.maxStudents)} students ·{" "}
                        {course.meetings}x meetings
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary-deep">
                        {formatIDR(course.price)}
                      </p>
                      {course.type === "semi-private" && (
                        <p className="text-[10px] font-medium text-coral-deep">per student</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setDetailsCourse(course)}
                    >
                      Details
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => addToCart(course.id, course.name)}>
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
              {!mounted && (
                <p className="px-5 py-8 text-center text-sm text-charcoal-soft">
                  Memuat daftar harga...
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-charcoal-soft">
            <Badge tone="outline">Info</Badge>
            <p>
              Harga paket dapat diperbarui admin melalui dashboard — halaman ini selalu
              menampilkan harga terkini. Semi-Private dihitung{" "}
              <span className="font-semibold text-charcoal">per siswa</span>.
            </p>
          </div>
          <div className="mt-6 text-center">
            <Link href="/courses" className={buttonClasses("outline", "md")}>
              Telusuri semua program
            </Link>
          </div>
        </Reveal>
      </div>

      <CourseDetailsModal
        course={detailsCourse}
        open={detailsCourse !== null}
        onClose={() => setDetailsCourse(null)}
      />
    </section>
  );
}
