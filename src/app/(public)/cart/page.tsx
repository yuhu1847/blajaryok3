import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import CartClientPage from "./CartClientPage";

export const metadata: Metadata = {
  title: "My Cart",
  description: "Keranjang pendaftaran kursusmu di BLAJAR.YOK.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <CartClientPage />
    </Suspense>
  );
}
