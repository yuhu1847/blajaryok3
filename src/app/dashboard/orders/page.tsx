import type { Metadata } from "next";
import { Suspense } from "react";

import { FullScreenLoader } from "@/components/shared/guards";
import StudentOrdersClientPage from "@/components/student/StudentOrdersClientPage";

export const metadata: Metadata = {
  title: "My Orders",
  description: "Riwayat dan status pendaftaran kursusmu.",
};

export default function StudentOrdersPage() {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <StudentOrdersClientPage />
    </Suspense>
  );
}
