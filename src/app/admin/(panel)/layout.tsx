import type { Metadata } from "next";

import { AdminShell, AdminShellContent } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s — Admin BLAJAR.YOK" },
  robots: { index: false },
};

export default function AdminPanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AdminShell>
      <AdminShellContent>{children}</AdminShellContent>
    </AdminShell>
  );
}
