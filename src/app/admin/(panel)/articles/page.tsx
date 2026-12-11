import type { Metadata } from "next";

import { AdminArticlesContent } from "@/components/admin/AdminArticlesContent";

export const metadata: Metadata = {
  title: "Article Management",
  description: "Kelola artikel English Tips.",
};

export default function AdminArticlesPage() {
  return <AdminArticlesContent />;
}
