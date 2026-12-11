"use client";

import {
  BookOpen,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Newspaper,
  Settings,
  Users,
  X,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { RequireAdmin } from "@/components/shared/guards";
import { Logo } from "@/components/shared/TurtleMascot";
import { Button } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import type { LucideIcon } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

const NAV: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/articles", label: "Articles", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (item: (typeof NAV)[number]) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <nav aria-label="Navigasi admin">
      <ul className="space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-sunny text-charcoal shadow-sm"
                    : "text-primary-soft hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function AdminShellContent({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  const handleLogout = () => {
    logout();
    toast.success("Logout admin berhasil", "Sampai jumpa!");
    router.replace("/admin/login");
  };

  const current = NAV.find((item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href),
  );

  return (
    <div className="flex min-h-screen bg-warm">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-charcoal lg:flex">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
          <Logo />
          <span className="rounded-full bg-sunny/90 px-2 py-0.5 text-[10px] font-bold text-charcoal">
            ADMIN
          </span>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <AdminNav />
        </div>
        <div className="space-y-2 border-t border-white/10 px-3 py-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary-soft transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            View Public Site
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-coral transition hover:bg-coral/15"
          >
            <LogOut className="h-4 w-4" />
            Admin Logout
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-charcoal">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <Logo />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu admin"
                className="rounded-full p-1.5 text-primary-soft hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <AdminNav onNavigate={() => setMobileOpen(false)} />
            </div>
            <div className="border-t border-white/10 px-3 py-4">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-coral transition hover:bg-coral/15"
              >
                <LogOut className="h-4 w-4" />
                Admin Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-mint-deep bg-warm/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-charcoal hover:bg-mint lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu admin"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            </button>
            <h1 className="font-heading text-sm font-bold text-charcoal sm:text-base">
              {current?.label ?? "Admin"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-mint-deep bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-soft transition hover:border-primary-soft sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <span className="flex items-center gap-2 rounded-full bg-charcoal px-3 py-1.5 text-xs font-bold text-white">
              <GraduationCap className="h-3.5 w-3.5 text-sunny" />
              Admin
            </span>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return <RequireAdmin>{children}</RequireAdmin>;
}

export { AdminShellContent };
