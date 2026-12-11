"use client";

import {
  BookOpen,
  ClipboardList,
  Clock,
  Newspaper,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { OrderStatusBadge, Badge } from "@/components/shared/ui";
import { COURSE_TYPE_SHORT } from "@/config/brand";
import { formatDate, formatIDR } from "@/lib/format";
import { getAllOrders, getCoursePopularity } from "@/lib/orders/order-service";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Article, Course, Order, User } from "@/types";

export function AdminDashboardContent() {
  const mounted = useMounted();
  const users = useDbCollection<User>("users", []);
  const courses = useDbCollection<Course>("courses", []);
  const orders = useDbCollection<Order>("orders", []);
  const articles = useDbCollection<Article>("articles", []);

  const students = users.filter((u) => u.role === "student");
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const paidOrders = orders.filter((o) => o.status === "paid");
  const publishedArticles = articles.filter((a) => a.status === "published");

  const stats = [
    { icon: Users, label: "Total Registered Students", value: students.length, href: "/admin/users", tone: "bg-mint text-primary-deep" },
    { icon: BookOpen, label: "Total Course Packages", value: courses.length, href: "/admin/courses", tone: "bg-mint text-primary-deep" },
    { icon: ClipboardList, label: "Total Orders", value: orders.length, href: "/admin/orders", tone: "bg-mint text-primary-deep" },
    { icon: Clock, label: "Pending Orders", value: pendingOrders.length, href: "/admin/orders?status=pending", tone: "bg-sunny/30 text-[#8a6d14]" },
    { icon: Wallet, label: "Paid Orders", value: paidOrders.length, href: "/admin/orders?status=paid", tone: "bg-primary/15 text-primary-deep" },
    { icon: Newspaper, label: "Published Articles", value: publishedArticles.length, href: "/admin/articles", tone: "bg-coral/15 text-coral-deep" },
  ];

  const recentOrders = useMemo(
    () => [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
    [orders],
  );

  const recentUsers = useMemo(
    () =>
      students
        .filter((u) => !u.isSampleData)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    [students],
  );

  const popularity = useMemo(() => {
    const pop = getCoursePopularity();
    return Object.entries(pop)
      .map(([courseId, count]) => {
        const course = courses.find((c) => c.id === courseId);
        return { courseId, name: course?.name ?? "Paket dihapus", count };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [courses, orders]);

  const maxPop = Math.max(1, ...popularity.map((p) => p.count));
  const hasSampleData = users.some((u) => u.isSampleData) || orders.some((o) =>
    ["BY-260812-M4K7", "BY-261001-P2X9", "BY-261128-T6R3", "BY-261015-C8J2", "BY-261020-D5L8", "BY-261107-E9N4", "BY-261025-F3Q6"].includes(o.id),
  );

  return (
    <div className="space-y-6">
      {hasSampleData && (
        <div className="rounded-xl border border-sunny/60 bg-sunny/10 px-4 py-3 text-sm text-charcoal-soft">
          <Badge tone="sunny" className="mr-2">
            Sample data
          </Badge>
          Dashboard ini memuat data demonstrasi (siswa, pesanan, artikel, testimoni
          contoh) agar kamu bisa langsung mencoba semua fitur. Semua data bisa diubah
          atau direset lewat Settings.
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map(({ icon: Icon, label, value, href, tone }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-xl2 border border-mint-deep bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone} transition group-hover:scale-110`}>
              <Icon className="h-4.5 w-4.5" />
            </span>
            <p className="mt-2.5 font-heading text-2xl font-bold text-charcoal">
              {mounted ? value : "—"}
            </p>
            <p className="text-[11px] font-medium leading-tight text-charcoal-soft">
              {label}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {/* Recent orders */}
        <section className="rounded-xl2 border border-mint-deep bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-charcoal">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-primary-deep hover:underline">
              Kelola →
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-mint-deep py-8 text-center text-sm text-charcoal-soft">
              Belum ada pesanan.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-mint">
              {recentOrders.map((order) => {
                const buyer = users.find((u) => u.id === order.userId);
                return (
                  <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-bold text-charcoal">{order.id}</p>
                      <p className="truncate text-xs text-charcoal-soft">
                        {buyer?.fullName ?? "Unknown"} · {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-charcoal">{formatIDR(order.total)}</span>
                      <OrderStatusBadge status={order.status} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Recent registrations */}
        <section className="rounded-xl2 border border-mint-deep bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-charcoal">
              Recent Registrations
            </h2>
            <Link href="/admin/users" className="text-sm font-semibold text-primary-deep hover:underline">
              Kelola →
            </Link>
          </div>
          {recentUsers.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-mint-deep py-8 text-center text-sm text-charcoal-soft">
              Belum ada pendaftar baru.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-mint">
              {recentUsers.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-2 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-primary-deep">
                      {u.fullName.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-charcoal">{u.fullName}</p>
                      <p className="truncate text-xs text-charcoal-soft">{u.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-charcoal-soft">{formatDate(u.createdAt)}</p>
                    <Badge tone={u.accountStatus === "active" ? "mint" : "charcoal"}>
                      {u.accountStatus}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Course popularity */}
        <section className="rounded-xl2 border border-mint-deep bg-white p-5 shadow-card xl:col-span-2">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Course Popularity (berdasarkan item pesanan)
          </h2>
          {popularity.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-mint-deep py-8 text-center text-sm text-charcoal-soft">
              Belum ada data pesanan.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {popularity.map((p) => (
                <li key={p.courseId}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate font-semibold text-charcoal">{p.name}</span>
                    <span className="ml-3 shrink-0 text-xs font-bold text-charcoal-soft">
                      {p.count} enrollments
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mint">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(p.count / maxPop) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
