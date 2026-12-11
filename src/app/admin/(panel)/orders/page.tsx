import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import AdminOrdersClientContent from "@/components/admin/AdminOrdersContent";

export const metadata: Metadata = {
  title: "Order Management",
  description: "Kelola pesanan siswa BLAJAR.YOK.",
};

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <AdminOrdersClientContent />
    </Suspense>
  );
}
