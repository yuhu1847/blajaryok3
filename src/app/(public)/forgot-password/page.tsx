import type { Metadata } from "next";
import Link from "next/link";
import { ServerCrash } from "lucide-react";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { buttonClasses } from "@/components/shared/styles";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Halaman pemulihan kata sandi demo BLAJAR.YOK.",
  alternates: { canonical: "/forgot-password" },
};

export default function ForgotPasswordPage() {
  return (
    <section className="bg-warm py-14 sm:py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <div className="rounded-xl2 border border-mint-deep bg-white p-8 text-center shadow-card">
          <TurtleMascot size={140} mood="happy" className="mx-auto" />
          <h1 className="mt-4 font-heading text-2xl font-bold text-charcoal">
            Lupa Kata Sandi?
          </h1>
          <div className="mt-4 space-y-3 rounded-xl border border-sunny/60 bg-sunny/10 px-4 py-4 text-left">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-charcoal-soft">
              <ServerCrash className="mt-0.5 h-4 w-4 shrink-0 text-sunny-deep" />
              Fitur pemulihan kata sandi membutuhkan integrasi backend (pengiriman
              email), sehingga <span className="font-semibold text-charcoal">belum
              tersedia di versi demo ini</span>.
            </p>
            <p className="text-sm leading-relaxed text-charcoal-soft">
              Untuk mencoba demo, kamu bisa:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-charcoal-soft">
              <li>
                Mendaftar akun baru di halaman{" "}
                <Link href="/register" className="font-semibold text-primary-deep hover:underline">
                  Register
                </Link>
                , atau
              </li>
              <li>
                Memakai akun demo{" "}
                <span className="font-mono text-xs font-semibold text-charcoal">
                  demo.student@blajaryok.id / Student@123
                </span>
                .
              </li>
            </ul>
          </div>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login" className={buttonClasses("primary", "md")}>
              Kembali ke Login
            </Link>
            <Link href="/register" className={buttonClasses("outline", "md")}>
              Buat Akun Baru
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
