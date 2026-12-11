import type { Metadata } from "next";

import { DashboardOverview } from "@/components/student/DashboardOverview";

export const metadata: Metadata = {
  title: "Overview",
  description: "Ringkasan aktivitas pendaftaran kursusmu di BLAJAR.YOK.",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}
