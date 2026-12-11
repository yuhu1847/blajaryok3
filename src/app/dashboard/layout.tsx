import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { StudentShell } from "@/components/student/StudentShell";

export const metadata: Metadata = {
  title: { default: "Student Dashboard", template: "%s — Student Dashboard" },
  robots: { index: false },
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-warm">
        <StudentShell>{children}</StudentShell>
      </main>
    </div>
  );
}
