import type { Metadata } from "next";

import { AdminSettingsContent } from "@/components/admin/AdminSettingsContent";

export const metadata: Metadata = {
  title: "Website Settings",
  description: "Pengaturan konten situs BLAJAR.YOK.",
};

export default function AdminSettingsPage() {
  return <AdminSettingsContent />;
}
