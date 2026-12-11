"use client";

import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Clock,
  Mail,
  Phone,
  ShoppingCart,
  UserRound,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { CourseCard } from "@/components/shared/CourseCard";
import { OrderStatusBadge, Badge, buttonClasses } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { COURSE_TYPE_LABELS } from "@/config/brand";
import { formatDate, formatIDR } from "@/lib/format";
import { getOrdersByUser } from "@/lib/orders/order-service";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Course, Order } from "@/types";

export function DashboardOverview() {
  const { user } = useAuth();
  const { count, total } = useCart();
  const mounted = useMounted();
  const courses = useDbCollection<Course>("courses", []);
  const orders = useDbCollection<Order>("orders", []);

  const activePackages = useMemo(
    () =>
      courses
        .filter((c) => c.status === "active")
        .sort(
          (a, b) =>
            ["private", "semi-private", "regular"].indexOf(a.type) -
              ["private", "semi-private", "regular"].indexOf(b.type) ||
            a.price - b.price,
        )
        .slice(0, 3),
    [courses],
  );

  const myOrders = useMemo(
    () => getOrdersByUser(user?.id ?? null).slice(0, 4),
    [user?.id, orders],
  );

  const pendingCount = useMemo(
    () =>
      getOrdersByUser(user?.id ?? null).filter(
        (o) => o.status === "pending" || o.status === "awaiting_payment",
      ).length,
    [user?.id, orders],
  );

  const stats = [
    {
      icon: ShoppingCart,
      label: "Item di keranjang",
      value: count,
      href: "/cart",
    },
    {
      icon: ClipboardList,
      label: "Total pesanan",
      value: myOrders.length,
      href: "/dashboard/orders",
    },
    {
      icon: Clock,
      label: "Menunggu proses",
      value: pendingCount,
      href: "/dashboard/orders",
    },
    {
      icon: Wallet,
      label: "Nilai keranjang",
      value: formatIDR(total),
      href: "/cart",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="rounded-xl2 border border-mint-deep bg-gradient-to-r from-mint to-white p-6 shadow-card">
        <p className="text-xs font-bold uppercase tracking-wide text-primary-deep/80">
          Student Dashboard
        </p>
        <h1 className="mt-1 font-heading text-2xl font-bold text-charcoal">
          Hi, {user ? user.fullName.split(" ")[0] : "Siswa"}! Siap belajar hari ini?
        </h1>
        <p className="mt-1 text-sm text-charcoal-soft">
          Pantau keranjang dan pendaftaran kursusmu, atau jelajahi paket kelas baru.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, href }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-xl2 border border-mint-deep bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint text-primary-deep transition group-hover:bg-primary group-hover:text-white">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <p className="mt-2.5 truncate font-heading text-lg font-bold text-charcoal">
              {mounted ? value : "—"}
            </p>
            <p className="text-xs text-charcoal-soft">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <section className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Aktivitas Pesanan Terbaru
          </h2>
          <Link
            href="/dashboard/orders"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-deep hover:underline"
          >
            Lihat semua
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {myOrders.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-mint-deep bg-warm px-4 py-8 text-center">
            <p className="text-sm text-charcoal-soft">
              Belum ada pesanan. Pilih paket kelas pertamamu dan checkout!
            </p>
            <Link href="/courses" className={buttonClasses("primary", "sm", "mt-3")}>
              <BookOpen className="h-3.5 w-3.5" />
              Browse Courses
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-mint">
            {myOrders.map((order) => (
              <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-sm font-bold text-charcoal">{order.id}</p>
                  <p className="mt-0.5 truncate text-xs text-charcoal-soft">
                    {order.items.map((i) => i.name).join(", ")} · {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-charcoal">
                    {formatIDR(order.total)}
                  </span>
                  <OrderStatusBadge status={order.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Available packages */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Paket Kelas Tersedia
          </h2>
          <Link
            href="/dashboard/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-deep hover:underline"
          >
            Browse semua
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {!mounted ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
            ))}
          </div>
        ) : (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {activePackages.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      {/* Account info */}
      <section className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Informasi Akun
          </h2>
          <Link
            href="/dashboard/profile"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-deep hover:underline"
          >
            Edit profil
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <UserRound className="h-4 w-4 text-primary" />
            <div>
              <dt className="text-xs text-charcoal-soft">Nama</dt>
              <dd className="font-semibold text-charcoal">{user?.fullName}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <div className="min-w-0">
              <dt className="text-xs text-charcoal-soft">Email</dt>
              <dd className="truncate font-semibold text-charcoal">{user?.email}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <div>
              <dt className="text-xs text-charcoal-soft">Telepon</dt>
              <dd className="font-semibold text-charcoal">
                {user?.phoneNumber || "Belum diisi"}
              </dd>
            </div>
          </div>
          <div>
            <dt className="text-xs text-charcoal-soft">Bergabung</dt>
            <dd className="mt-0.5">
              <Badge tone="mint">{formatDate(user?.createdAt ?? "")}</Badge>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
