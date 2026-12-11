"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ChevronDown, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/public/Sections";
import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { Badge, SectionHeading, buttonClasses } from "@/components/shared/ui";
import { formatDate } from "@/lib/format";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Article, Testimonial } from "@/types";

/* ── Testimonials ──────────────────────────────────────────── */

export function TestimonialsSection() {
  const mounted = useMounted();
  const testimonials = useDbCollection<Testimonial>("testimonials", []);
  const published = testimonials.filter((t) => t.status === "published");

  return (
    <section id="testimonials" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Cerita dari Kelas BLAJAR.YOK"
            description="Testimoni di bawah ini adalah konten demonstrasi untuk keperluan pengembangan — bukan ulasan pelanggan terverifikasi."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {!mounted
            ? [0, 1, 2].map((i) => (
                <div key={i} className="h-48 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
              ))
            : published.map((t, i) => (
                <Reveal key={t.id} delay={i * 0.08}>
                  <figure className="flex h-full flex-col rounded-xl2 border border-mint-deep bg-warm p-6 shadow-card">
                    <div
                      className="flex items-center gap-1 text-sunny-deep"
                      aria-label={`Rating ${t.rating} dari 5`}
                    >
                      {Array.from({ length: 5 }).map((_, s) => (
                        <svg
                          key={s}
                          viewBox="0 0 24 24"
                          className={`h-4 w-4 ${s < t.rating ? "fill-current" : "fill-mint-deep text-mint-deep"}`}
                          aria-hidden="true"
                        >
                          <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 16.9 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-soft">
                      &ldquo;{t.content}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 border-t border-mint-deep pt-3">
                      <p className="text-sm font-bold text-charcoal">{t.name}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-charcoal-soft/70">
                        <Info className="h-3 w-3" />
                        Demo testimonial
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
          {mounted && published.length === 0 && (
            <div className="col-span-full flex flex-col items-center gap-3 rounded-xl2 border border-dashed border-mint-deep py-12 text-center">
              <TurtleMascot size={110} />
              <p className="text-sm text-charcoal-soft">
                Belum ada testimoni yang dipublikasikan.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ accordion ─────────────────────────────────────────── */

const FAQS = [
  {
    q: "Apa perbedaan kelas Private dan Regular?",
    a: "Private Class memberikan pendampingan personal satu siswa dengan satu tutor, sehingga materi bisa disesuaikan sepenuhnya dengan kebutuhanmu. Regular Class terdiri dari 5–7 siswa dengan format diskusi dan aktivitas kelompok yang lebih dinamis — serta harga yang lebih ramah di kantong.",
  },
  {
    q: "Berapa jumlah siswa dalam satu kelas?",
    a: "Private: 1 siswa. Semi-Private: 2–3 siswa per kelompok. Regular: 5–7 siswa per kelas. Ukuran kelas kecil sengaja dipilih supaya kamu lebih sering berbicara dan mendapat perhatian dari tutor.",
  },
  {
    q: "Apakah pemula bisa mengikuti kelas?",
    a: "Tentu bisa! Banyak peserta kami memulai dari nol. Materi disusun bertahap dari percakapan dasar, dan tutor terbiasa menyesuaikan kecepatan belajar dengan kemampuan setiap siswa. Pelan-pelan, yang penting makin jago!",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Buat akun lewat halaman Register, lalu pilih paket kelas yang kamu inginkan dan masukkan ke keranjang. Selesaikan proses checkout di website — pesananmu akan muncul di dashboard dan statusnya bisa dipantau langsung.",
  },
  {
    q: "Bagaimana cara memilih paket?",
    a: "Sesuaikan dengan gaya belajar dan budgetmu: ingin fokus personal pilih Private; ingin belajar bareng 1–2 teman pilih Semi-Private; ingin suasana kelas yang ramai pilih Regular. Atur jumlah pertemuan (10x atau 20x) sesuai waktu yang kamu punya.",
  },
  {
    q: "Bagaimana cara melihat pesanan saya?",
    a: "Setelah login, buka menu My Orders di dashboard. Semua pesanan beserta statusnya (Pending, Awaiting Payment, Paid, Confirmed, Cancelled) tampil di halaman tersebut, lengkap dengan rincian paket.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-20 bg-warm py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Pertanyaan yang Sering Ditanyakan" />
        </Reveal>
        <div className="mt-8 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 0.04}>
                <div
                  className={`overflow-hidden rounded-xl2 border bg-white transition ${
                    isOpen ? "border-primary-soft shadow-card" : "border-mint-deep"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-charcoal sm:text-base">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                      className="shrink-0 text-primary"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduce ? {} : { height: 0, opacity: 0 }}
                        animate={reduce ? {} : { height: "auto", opacity: 1 }}
                        exit={reduce ? {} : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                      >
                        <p className="border-t border-mint px-5 py-4 text-sm leading-relaxed text-charcoal-soft">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── English Tips preview ──────────────────────────────────── */

function ArticleThumb({ article }: { article: Article }) {
  if (article.imageUrl) {
    return (
      <img
        src={article.imageUrl}
        alt={article.title}
        loading="lazy"
        className="h-40 w-full object-cover"
      />
    );
  }
  return (
    <div className="flex h-40 w-full items-center justify-center bg-gradient-to-br from-mint to-[#d8ebdd]">
      <TurtleMascot size={92} />
    </div>
  );
}

export function TipsPreviewSection() {
  const mounted = useMounted();
  const articles = useDbCollection<Article>("articles", []);
  const latest = articles
    .filter((a) => a.status === "published")
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
    .slice(0, 3);

  return (
    <section id="tips" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="English Tips"
            title="Tips & Artikel Terbaru"
            description="Bacaan ringan untuk menemani perjalanan belajarmu."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {!mounted
            ? [0, 1, 2].map((i) => (
                <div key={i} className="h-72 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
              ))
            : latest.map((article, i) => (
                <Reveal key={article.id} delay={i * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-mint-deep bg-warm shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
                    <div className="overflow-hidden">
                      <ArticleThumb article={article} />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="flex items-center gap-1.5 text-xs text-charcoal-soft">
                        <CalendarDays className="h-3.5 w-3.5 text-primary" />
                        {formatDate(article.publicationDate)}
                      </p>
                      <h3 className="mt-2 font-heading text-base font-bold leading-snug text-charcoal">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal-soft">
                        {article.description}
                      </p>
                      <Link
                        href={`/tips?id=${article.id}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary-deep transition group-hover:gap-2.5"
                      >
                        Read More
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
          {mounted && latest.length === 0 && (
            <div className="col-span-full flex flex-col items-center gap-3 rounded-xl2 border border-dashed border-mint-deep py-12 text-center">
              <TurtleMascot size={110} />
              <p className="text-sm text-charcoal-soft">
                Belum ada artikel — admin bisa menambahkannya lewat dashboard.
              </p>
            </div>
          )}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 text-center">
            <Link href="/tips" className={buttonClasses("outline", "md")}>
              Lihat semua English Tips
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
