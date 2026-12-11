import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import RegisterClientPage from "@/components/public/RegisterClientPage";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Buat akun BLAJAR.YOK gratis — nama, email, dan kata sandi. Mulai pilih paket kelas bahasa Inggris favoritmu.",
  alternates: { canonical: "/register" },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <RegisterClientPage />
    </Suspense>
  );
}
