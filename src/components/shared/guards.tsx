"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { useAuth } from "@/contexts/AuthContext";

export function FullScreenLoader({ label = "Menyiapkan halaman..." }: { label?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <TurtleMascot size={120} />
      <div className="flex items-center gap-2 text-sm text-charcoal-soft">
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"
          aria-hidden="true"
        />
        {label}
      </div>
    </div>
  );
}

/**
 * Guard for student-only areas. Students proceed, admins get bounced to the
 * admin panel, anonymous visitors go to /login with a `next` redirect.
 */
export function RequireStudent({ children }: { children: ReactNode }) {
  const { ready, user, role } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (role === "admin") {
      router.replace("/admin");
    }
  }, [ready, user, role, router, pathname]);

  if (!ready) return <FullScreenLoader />;
  if (!user || role !== "student") return <FullScreenLoader label="Mengalihkan..." />;

  return <>{children}</>;
}

/** Guard for admin-only areas. Students & anonymous users are redirected. */
export function RequireAdmin({ children }: { children: ReactNode }) {
  const { ready, user, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user || role !== "admin") {
      router.replace("/admin/login");
    }
  }, [ready, user, role, router]);

  if (!ready) return <FullScreenLoader />;
  if (!user || role !== "admin") return <FullScreenLoader label="Mengalihkan..." />;

  return <>{children}</>;
}
