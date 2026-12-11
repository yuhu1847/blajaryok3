import type { Metadata } from "next";

import { AdminUsersContent } from "@/components/admin/AdminUsersContent";

export const metadata: Metadata = {
  title: "User Management",
  description: "Kelola akun pengguna BLAJAR.YOK.",
};

export default function AdminUsersPage() {
  return <AdminUsersContent />;
}
