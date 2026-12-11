import type { Metadata } from "next";
import { Suspense } from "react";

import TipsClientPage from "@/components/public/TipsClientPage";
import { FullScreenLoader } from "@/components/shared/guards";

export const metadata: Metadata = {
  title: "English Tips",
  description:
    "Kumpulan artikel dan tips belajar bahasa Inggris dari BLAJAR.YOK: speaking, grammar, vocabulary, dan kebiasaan belajar yang konsisten.",
  alternates: { canonical: "/tips" },
};

export default function TipsPage() {
  return (
    <Suspense fallback={<FullScreenLoader label="Memuat artikel..." />}>
      <TipsClientPage />
    </Suspense>
  );
}
