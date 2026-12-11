import type { Metadata } from "next";

import { AdminDashboardContent } from "@/components/admin/AdminDashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Ringkasan statistik platform BLAJAR.YOK.",
};

export default function AdminDashboardPage() {
  return <AdminDashboardContent />;
}
