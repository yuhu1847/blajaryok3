"use client";

import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { RequireStudent } from "@/components/shared/guards";
import { Button } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { firstName } from "@/lib/format";
import type { LucideIcon } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
  cart?: boolean;
}

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/courses", label: "Browse Courses", icon: BookOpen },
  { href: "/cart", label: "My Cart", icon: ShoppingCart, cart: true },
  { href: "/dashboard/orders", label: "My Orders", icon: ClipboardList },
  { href: "/dashboard/profile", label: "My Profile", icon: UserRound },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <RequireStudent>
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:py-8">
        {/* Sidebar (desktop) */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-24 rounded-xl2 border border-mint-deep bg-white p-4 shadow-card">
            <div className="mb-3 flex items-center gap-3 border-b border-mint pb-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {user?.fullName.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-charcoal">
                  {user ? firstName(user.fullName) : "Siswa"}
                </p>
                <p className="text-[11px] text-charcoal-soft">Student Account</p>
              </div>
            </div>
            <SidebarNav />
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <MobileTabs />
          {children}
        </div>
      </div>
    </RequireStudent>
  );
}

function isActive(pathname: string, item: NavItem) {
  return item.exact ? pathname === item.href : pathname.startsWith(item.href);
}

function useLogout() {
  const { logout } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const handleLogout = () => {
    setLoggingOut(true);
    logout();
    toast.success("Berhasil keluar", "Sampai jumpa lagi di BLAJAR.YOK!");
    router.push("/");
  };
  return { handleLogout, loggingOut };
}

/** Desktop sidebar navigation. */
function SidebarNav() {
  const pathname = usePathname();
  const { count } = useCart();
  const { handleLogout, loggingOut } = useLogout();

  return (
    <nav aria-label="Navigasi dashboard siswa">
      <ul className="space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "text-charcoal-soft hover:bg-mint hover:text-primary-deep"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.cart && count > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/25 text-white" : "bg-coral text-white"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 border-t border-mint pt-2">
        <Button
          variant="ghost"
          size="md"
          loading={loggingOut}
          onClick={handleLogout}
          className="w-full !justify-start gap-2.5 text-coral-deep hover:bg-coral/10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </nav>
  );
}

/** Mobile horizontal tabs. */
function MobileTabs() {
  const pathname = usePathname();
  const { count } = useCart();
  const { handleLogout } = useLogout();

  return (
    <nav
      aria-label="Navigasi dashboard siswa"
      className="mb-4 rounded-xl2 border border-mint-deep bg-white px-3 py-2.5 shadow-card lg:hidden"
    >
      <ul className="flex gap-2 overflow-x-auto pb-0.5">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-primary text-white"
                    : "border border-mint-deep bg-white text-charcoal-soft"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
                {item.cart && count > 0 && (
                  <span className="rounded-full bg-coral px-1.5 text-[10px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
        <li className="shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full border border-coral/40 bg-white px-3.5 py-2 text-xs font-semibold text-coral-deep"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}
