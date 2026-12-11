"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingCart,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/shared/TurtleMascot";
import { NAV_LINKS } from "@/config/brand";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { firstName, initials } from "@/lib/format";
import { Button, buttonClasses } from "@/components/shared/ui";

export function Header() {
  const { ready, user, isStudent, isAdmin, logout } = useAuth();
  const { count } = useCart();
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown / mobile menu on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // Close profile menu on outside click.
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    toast.success("Berhasil keluar", "Sampai jumpa lagi di BLAJAR.YOK!");
    router.push("/");
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-mint-deep bg-warm/90 shadow-soft backdrop-blur-md"
          : "border-transparent bg-warm/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="BLAJAR.YOK — Home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-mint text-primary-deep"
                  : "text-charcoal-soft hover:bg-mint/60 hover:text-primary-deep"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {!ready ? (
            <div className="h-9 w-40 animate-pulse rounded-full bg-mint" />
          ) : isStudent ? (
            <>
              <Link
                href="/cart"
                aria-label={`Keranjang belanja, ${count} paket`}
                className="relative rounded-full p-2.5 text-charcoal transition hover:bg-mint"
              >
                <ShoppingCart className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-mint-deep bg-white py-1 pl-1 pr-2.5 transition hover:border-primary-soft hover:shadow-soft"
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {initials(user!.fullName)}
                  </span>
                  <span className="hidden max-w-28 truncate text-sm font-semibold text-charcoal sm:block">
                    {firstName(user!.fullName)}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-charcoal-soft" />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl2 border border-mint-deep bg-white py-1.5 shadow-card-hover"
                      role="menu"
                    >
                      <div className="border-b border-mint px-4 pb-2 pt-1">
                        <p className="truncate text-sm font-bold text-charcoal">
                          {user!.fullName}
                        </p>
                        <p className="truncate text-xs text-charcoal-soft">{user!.email}</p>
                      </div>
                      <MenuLink href="/dashboard" icon={LayoutDashboard}>
                        Student Dashboard
                      </MenuLink>
                      <MenuLink href="/cart" icon={ShoppingCart}>
                        My Cart
                      </MenuLink>
                      <MenuLink href="/dashboard/orders" icon={UserRound}>
                        My Orders
                      </MenuLink>
                      <MenuLink href="/dashboard/profile" icon={UserRound}>
                        My Profile
                      </MenuLink>
                      <div className="border-t border-mint pt-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 px-4 py-2 text-sm font-medium text-coral-deep transition hover:bg-mint"
                          role="menuitem"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : isAdmin ? (
            <>
              <Link href="/admin" className={buttonClasses("deep", "sm")}>
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className={buttonClasses("ghost", "md")}>
                Login
              </Link>
              <Link href="/register" className={buttonClasses("primary", "md")}>
                Register
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className="rounded-full p-2 text-charcoal transition hover:bg-mint lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-mint bg-warm lg:hidden"
            aria-label="Navigasi mobile"
          >
            <div className="space-y-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive(link.href)
                      ? "bg-mint text-primary-deep"
                      : "text-charcoal-soft hover:bg-mint/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {!ready ? null : isStudent ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary-deep hover:bg-mint/60"
                  >
                    Student Dashboard
                  </Link>
                  <Link
                    href="/cart"
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary-deep hover:bg-mint/60"
                  >
                    My Cart ({count})
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-coral-deep hover:bg-mint/60"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link href="/login" className={buttonClasses("outline", "md", "flex-1")}>
                    Login
                  </Link>
                  <Link href="/register" className={buttonClasses("primary", "md", "flex-1")}>
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuLink({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: typeof UserRound;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-charcoal transition hover:bg-mint"
      role="menuitem"
    >
      <Icon className="h-4 w-4 text-primary" />
      {children}
    </Link>
  );
}
