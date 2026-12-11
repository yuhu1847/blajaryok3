"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { buttonClasses } from "@/components/shared/ui";
import { useSettings } from "@/lib/storage/hooks";

export default function ContactContent() {
  const settings = useSettings();

  return (
    <section className="bg-warm py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-primary-deep">
            Contact
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Ngobrol Dulu, Yuk!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-soft sm:text-base">
            Ada pertanyaan soal paket kelas? Informasi kontak di bawah ini adalah
            <span className="font-semibold text-charcoal"> placeholder demo</span> —
            admin dapat mengaturnya lewat dashboard.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <ContactCard
            icon={Mail}
            label="Email"
            value={settings.contactEmail}
            note="placeholder — bukan email aktif"
          />
          <ContactCard
            icon={Phone}
            label="Telepon"
            value={settings.contactPhone}
            note="placeholder — bukan nomor aktif"
          />
          <ContactCard
            icon={MapPin}
            label="Lokasi"
            value={settings.contactAddress}
            note="akan diperbarui"
          />
          <ContactCard
            icon={Clock}
            label="Jam Operasional"
            value="Senin–Sabtu, 09.00–17.00 WIB"
            note="placeholder"
          />
        </div>

        <div className="mt-10 rounded-xl2 border border-mint-deep bg-mint/40 p-8 text-center">
          <TurtleMascot size={130} className="mx-auto" />
          <h2 className="mt-3 font-heading text-xl font-bold text-charcoal">
            Cara tercepat: daftar langsung di website!
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-charcoal-soft">
            Pendaftaran kelas sepenuhnya online. Buat akun, pilih paket, checkout —
            dan pantau status pendaftaranmu dari dashboard kapan saja.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className={buttonClasses("primary", "md")}>
              Daftar Sekarang
            </Link>
            <Link href="/#faq" className={buttonClasses("ghost", "md")}>
              Lihat FAQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl2 border border-mint-deep bg-white p-5 shadow-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary-deep">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <h2 className="text-sm font-bold text-charcoal">{label}</h2>
        <p className="mt-0.5 break-words text-sm text-charcoal-soft">{value}</p>
        {note && (
          <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-charcoal-soft/60">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}
