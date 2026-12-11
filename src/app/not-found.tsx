import Link from "next/link";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { buttonClasses } from "@/components/shared/styles";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm px-4 py-16">
      <div className="max-w-md text-center">
        <TurtleMascot size={170} className="mx-auto" />
        <p className="mt-4 font-heading text-5xl font-bold text-primary">404</p>
        <h1 className="mt-2 font-heading text-xl font-bold text-charcoal">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
          Sepertinya kamu tersesat — seperti kura-kura di laut lelucon singkat ini.
          Tenang, jalan pulangnya dekat.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClasses("primary", "md")}>
            Kembali ke Home
          </Link>
          <Link href="/courses" className={buttonClasses("outline", "md")}>
            Lihat Program Kelas
          </Link>
        </div>
      </div>
    </div>
  );
}
