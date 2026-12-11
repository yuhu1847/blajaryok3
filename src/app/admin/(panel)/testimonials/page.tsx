import type { Metadata } from "next";

import { AdminTestimonialsContent } from "@/components/admin/AdminTestimonialsContent";

export const metadata: Metadata = {
  title: "Testimonial Management",
  description: "Kelola testimoni demonstrasi BLAJAR.YOK.",
};

export default function AdminTestimonialsPage() {
  return <AdminTestimonialsContent />;
}
