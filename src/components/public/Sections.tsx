"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Ear,
  Languages,
  Lightbulb,
  MessageCircleHeart,
  PenLine,
  Puzzle,
  Sparkles as SparklesIcon,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

import { Floating, TurtleMascot } from "@/components/shared/TurtleMascot";
import { SectionHeading } from "@/components/shared/ui";
import { useSettings } from "@/lib/storage/hooks";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ── About ─────────────────────────────────────────────────── */

export function AboutSection() {
  const settings = useSettings();
  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="About Us"
            title={settings.aboutTitle}
            align="left"
          />
          <p className="mt-4 text-sm leading-relaxed text-charcoal-soft sm:text-base">
            {settings.aboutDescription}
          </p>
          <div className="mt-6 space-y-3">
            {[
              {
                icon: Puzzle,
                title: "Flexible Learning",
                text: "Jadwal dan ritme belajar menyesuaikan kebutuhanmu, bukan sebaliknya.",
              },
              {
                icon: MessageCircleHeart,
                title: "Friendly Learning Environment",
                text: "Suasana kelas yang aman untuk bertanya, mencoba, dan salah.",
              },
              {
                icon: Languages,
                title: "Practical English Skills",
                text: "Materi berfokus pada bahasa Inggris yang benar-benar dipakai sehari-hari.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl2 border border-mint bg-warm p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-primary-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-charcoal">{title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal-soft">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto max-w-md">
          <div className="rounded-[2rem] bg-gradient-to-br from-mint to-[#dcecdf] p-8">
            <Floating duration={3.8}>
              <TurtleMascot size={220} className="mx-auto" />
            </Floating>
            <div className="rounded-xl2 bg-white/80 p-4 text-center backdrop-blur-sm">
              <p className="font-heading text-sm font-bold text-primary-deep">
                &ldquo;Pelan-pelan, yang penting makin jago!&rdquo;
              </p>
              <p className="mt-1 text-xs text-charcoal-soft">
                Kura-kura kami tahu: konsistensi mengalahkan kecepatan.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Why choose us ─────────────────────────────────────────── */

const WHY_CARDS = [
  {
    icon: Puzzle,
    title: "Flexible Learning",
    text: "Pilih paket dan ritme belajarmu sendiri — dari 10 hingga 20 pertemuan, dari personal sampai kelompok.",
  },
  {
    icon: Users,
    title: "Small Class Environment",
    text: "Kelas kecil (1–7 siswa) membuat kamu lebih sering bicara dan lebih mudah dipahami tutor.",
  },
  {
    icon: UserCheck,
    title: "Practical English Skills",
    text: "Fokus pada percakapan, grammar, dan vocabulary yang langsung bisa dipraktikkan.",
  },
  {
    icon: Wallet,
    title: "Affordable Programs",
    text: "Mulai dari Rp300.000 untuk paket Regular — belajar English nggak harus mahal.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why" className="scroll-mt-20 bg-warm py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Belajar English dengan Cara yang Lebih Ramah"
            description="Empat alasan kenapa BLAJAR.YOK cocok jadi teman belajarmu."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CARDS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group h-full rounded-xl2 border border-mint-deep bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-primary-deep transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-charcoal">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Learning benefits ─────────────────────────────────────── */

const BENEFITS = [
  { icon: MessageCircleHeart, title: "Speaking & Conversation" },
  { icon: BookOpen, title: "Grammar Fundamentals" },
  { icon: Lightbulb, title: "Vocabulary Development" },
  { icon: Ear, title: "Listening Skills" },
  { icon: BookOpen, title: "Reading Comprehension" },
  { icon: PenLine, title: "Writing Skills" },
  { icon: SparklesIcon, title: "English Confidence" },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Learning Benefits"
            title="What Will You Learn?"
            description="Area-area yang kamu latih selama mengikuti kelas — sebagai area belajar, bukan jaminan hasil instan. Setiap orang berkembang dengan kecepatannya sendiri."
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7 lg:gap-3">
          {BENEFITS.map(({ icon: Icon, title }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="flex h-full flex-col items-center gap-2.5 rounded-xl2 border border-mint bg-warm px-3 py-5 text-center transition hover:border-primary-soft hover:shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-primary-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-xs font-semibold leading-snug text-charcoal">{title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Learning process ──────────────────────────────────────── */

const STEPS = [
  {
    number: "1",
    title: "Create Your Account",
    text: "Daftar gratis dengan nama, email, dan kata sandi. Prosesnya cepat, tanpa ribet.",
  },
  {
    number: "2",
    title: "Choose Your Course",
    text: "Telusuri paket Private, Semi-Private, atau Regular, lalu masukkan pilihanmu ke keranjang.",
  },
  {
    number: "3",
    title: "Start Your English Journey",
    text: "Selesaikan pendaftaran dan pantau statusnya langsung dari dashboard akunmu.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 bg-warm py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Mulai dalam 3 Langkah Mudah"
          />
        </Reveal>
        <div className="relative mt-12 grid gap-8 md:grid-cols-3">
          <div
            className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-primary-soft md:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.12}>
              <div className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-white shadow-card ring-4 ring-warm">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-charcoal-soft">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
