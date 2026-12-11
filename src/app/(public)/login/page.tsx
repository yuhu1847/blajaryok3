import type { Metadata } from "next";
import { Suspense } from "react";

import LoginClientPage from "@/components/public/LoginClientPage";
import { FullScreenLoader } from "@/components/shared/guards";

export const metadata: Metadata = {
  title: "Login",
  description: "Masuk ke akun BLAJAR.YOK untuk melanjutkan pendaftaran kursus bahasa Inggrismu.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <LoginClientPage />
    </Suspense>
  );
}
