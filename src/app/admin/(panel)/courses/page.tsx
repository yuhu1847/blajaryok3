import type { Metadata } from "next";

import { AdminCoursesContent } from "@/components/admin/AdminCoursesContent";

export const metadata: Metadata = {
  title: "Course Management",
  description: "Kelola paket kelas BLAJAR.YOK.",
};

export default function AdminCoursesPage() {
  return <AdminCoursesContent />;
}
