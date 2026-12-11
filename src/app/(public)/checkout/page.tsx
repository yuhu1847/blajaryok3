import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import CheckoutClientPage from "./CheckoutClientPage";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Selesaikan pendaftaran paket kelas BLAJAR.YOK.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <CheckoutClientPage />
    </Suspense>
  );
}
