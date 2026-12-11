"use client";

import { ClipboardList, Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { OrderStatusBadge, Badge, EmptyState, Button, Select, buttonClasses } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { COURSE_TYPE_LABELS, ORDER_STATUS_LABELS } from "@/config/brand";
import { formatDateTime, formatIDR } from "@/lib/format";
import { getOrdersByUser } from "@/lib/orders/order-service";
import { useMounted } from "@/lib/storage/hooks";
import type { Order, OrderStatus } from "@/types";

const STATUS_FILTERS: (OrderStatus | "all")[] = [
  "all",
  "pending",
  "awaiting_payment",
  "paid",
  "confirmed",
  "cancelled",
];

function StatusChip({
  value,
  active,
  onClick,
  children,
}: {
  value: OrderStatus | "all";
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        active
          ? "bg-primary text-white"
          : "border border-mint-deep bg-white text-charcoal-soft hover:border-primary-soft"
      }`}
    >
      {children}
    </button>
  );
}

export function StudentOrdersContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const mounted = useMounted();

  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const highlight = searchParams.get("highlight");

  useEffect(() => {
    if (highlight) setExpanded(highlight);
  }, [highlight]);

  const myOrders = useMemo(() => getOrdersByUser(user?.id ?? null), [user?.id, mounted]);

  const filtered = useMemo(() => {
    let list = myOrders;
    if (statusFilter !== "all") list = list.filter((o) => o.status === statusFilter);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((o) => o.id.toLowerCase().includes(q));
    return list;
  }, [myOrders, statusFilter, query]);

  return (
    <section>
      <h1 className="font-heading text-2xl font-bold text-charcoal">My Orders</h1>
      <p className="mt-1 text-sm text-charcoal-soft">
        Riwayat pendaftaran kursusmu. Klik <span className="font-semibold">View Details</span>{" "}
        untuk melihat rincian pesanan.
      </p>

      {/* Filters */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <StatusChip key={s} value={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>
              {s === "all" ? "Semua" : ORDER_STATUS_LABELS[s]}
            </StatusChip>
          ))}
        </div>
        <div className="relative w-full lg:max-w-60">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nomor pesanan..."
            aria-label="Cari nomor pesanan"
            className="w-full rounded-full border border-mint-deep bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>
      </div>

      {/* List */}
      <div className="mt-5 space-y-4">
        {!mounted ? (
          <div className="h-48 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
        ) : filtered.length === 0 ? (
          <div className="rounded-xl2 border border-mint-deep bg-white shadow-card">
            <EmptyState
              mascotSize={150}
              title={myOrders.length === 0 ? "Belum ada pesanan" : "Tidak ada pesanan yang cocok"}
              description={
                myOrders.length === 0
                  ? "Kamu belum melakukan pendaftaran. Pilih paket kelas dan checkout untuk membuat pesanan pertamamu!"
                  : "Coba ubah filter status atau kata kunci pencarian."
              }
              action={
                <Link href="/courses" className={buttonClasses("primary", "md")}>
                  <ClipboardList className="h-4 w-4" />
                  Browse Courses
                </Link>
              }
            />
          </div>
        ) : (
          filtered.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              expanded={expanded === order.id}
              onToggle={() => setExpanded(expanded === order.id ? null : order.id)}
            />
          ))
        )}
      </div>
    </section>
  );
}

function OrderCard({
  order,
  expanded,
  onToggle,
}: {
  order: Order;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className={`overflow-hidden rounded-xl2 border bg-white shadow-card transition ${
        expanded ? "border-primary-soft" : "border-mint-deep"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-sm font-bold text-charcoal">{order.id}</p>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1 truncate text-xs text-charcoal-soft">
            {formatDateTime(order.createdAt)} · {order.items.length} paket
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-heading text-base font-bold text-primary-deep">
            {formatIDR(order.total)}
          </span>
          <Button variant={expanded ? "ghost" : "outline"} size="sm" onClick={onToggle}>
            {expanded ? "Tutup Detail" : "View Details"}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-mint bg-warm px-5 py-4">
          <ul className="divide-y divide-mint">
            {order.items.map((item) => (
              <li key={item.courseId} className="flex flex-wrap items-start justify-between gap-2 py-3">
                <div>
                  <p className="text-sm font-bold text-charcoal">
                    {item.name}
                    {item.quantity > 1 && (
                      <Badge tone="mint" className="ml-2">
                        ×{item.quantity}
                      </Badge>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-soft">
                    {COURSE_TYPE_LABELS[item.type]} · {item.meetings}x meetings ·{" "}
                    {formatIDR(item.price)}/paket
                  </p>
                </div>
                <p className="text-sm font-bold text-charcoal">
                  {formatIDR(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-3 border-t border-dashed border-mint-deep pt-3 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-charcoal-soft">Subtotal</p>
              <p className="text-sm font-semibold text-charcoal">{formatIDR(order.subtotal)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-charcoal-soft">Total</p>
              <p className="text-sm font-bold text-primary-deep">{formatIDR(order.total)}</p>
            </div>
          </div>

          {order.notes && (
            <div className="mt-3 rounded-xl bg-mint/60 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wide text-primary-deep/80">
                Catatan pendaftaran
              </p>
              <p className="mt-1 whitespace-pre-line text-sm text-charcoal-soft">
                {order.notes}
              </p>
            </div>
          )}

          <p className="mt-3 text-[11px] leading-relaxed text-charcoal-soft">
            Terakhir diperbarui {formatDateTime(order.updatedAt)}. Status pembayaran dan
            konfirmasi kelas dikelola oleh admin BLAJAR.YOK.
          </p>
        </div>
      )}
    </article>
  );
}

export default function StudentOrdersClientPage() {
  return <StudentOrdersContent />;
}
