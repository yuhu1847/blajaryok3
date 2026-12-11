import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import SuccessClientPage from "./SuccessClientPage";

export const metadata: Metadata = {
  title: "Order Success",
  description: "Pesanan kursus berhasil dibuat — pantau statusnya di dashboard.",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <SuccessClientPage />
    </Suspense>
  );
}
