"use client";

import { ClipboardList, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { OrderStatusBadge, Badge, Button, ConfirmDialog, Modal, Select } from "@/components/shared/ui";
import { ORDER_STATUS_LABELS } from "@/config/brand";
import { formatDateTime, formatIDR } from "@/lib/format";
import { updateOrderStatus, getAllOrders } from "@/lib/orders/order-service";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Order, OrderStatus, User } from "@/types";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "awaiting_payment",
  "paid",
  "confirmed",
  "cancelled",
];

const SENSITIVE: OrderStatus[] = ["paid", "confirmed", "cancelled"];

function statusQuestion(order: Order, next: OrderStatus): string {
  switch (next) {
    case "awaiting_payment":
      return `Status pesanan ${order.id} akan menjadi "Awaiting Payment". Lanjutkan?`;
    case "paid":
      return `Tandai pembayaran untuk ${order.id} sebagai diterima (Paid)? Tindakan ini menandakan kamu telah menerima pembayaran secara manual.`;
    case "confirmed":
      return `Konfirmasi pendaftaran ${order.id}? Siswa akan melihat status Confirmed di dashboard.`;
    case "cancelled":
      return `Batalkan pesanan ${order.id}? Siswa akan melihat status Cancelled di dashboard.`;
    default:
      return `Ubah status pesanan ${order.id} menjadi ${ORDER_STATUS_LABELS[next]}?`;
  }
}

export function AdminOrdersContent() {
  const mounted = useMounted();
  const orders = useDbCollection<Order>("orders", []);
  const users = useDbCollection<User>("users", []);
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);
  const [pendingChange, setPendingChange] = useState<{ order: Order; next: OrderStatus } | null>(null);

  // Deep-link from dashboard stat cards (?status=pending etc.)
  useEffect(() => {
    const s = searchParams.get("status");
    if (s && STATUS_OPTIONS.includes(s as OrderStatus)) {
      setStatusFilter(s as OrderStatus);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (statusFilter !== "all") list = list.filter((o) => o.status === statusFilter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((o) => o.id.toLowerCase().includes(q));
    }
    return list;
  }, [orders, statusFilter, query, mounted]);

  const applyStatusChange = () => {
    if (!pendingChange) return;
    updateOrderStatus(pendingChange.order.id, pendingChange.next);
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Order Management
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">
            Perbarui status pesanan secara manual — tidak ada payment gateway otomatis
            di versi demo.
          </p>
        </div>
        <Badge tone="mint">{mounted ? `${filtered.length} pesanan` : "..."}</Badge>
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nomor pesanan (BY-...)"
            aria-label="Cari nomor pesanan"
            className="w-full rounded-full border border-mint-deep bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "all")}
          aria-label="Filter status pesanan"
          className="w-full sm:w-56"
        >
          <option value="all">Semua status</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {ORDER_STATUS_LABELS[s]}
            </option>
          ))}
        </Select>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-mint-deep bg-mint text-xs uppercase tracking-wide text-primary-deep">
                <th className="px-4 py-3 font-bold">Order ID</th>
                <th className="px-4 py-3 font-bold">Student</th>
                <th className="px-4 py-3 font-bold">Packages</th>
                <th className="px-4 py-3 font-bold">Total</th>
                <th className="px-4 py-3 font-bold">Date</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!mounted ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-charcoal-soft">
                    Memuat data pesanan...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-charcoal-soft">
                    <ClipboardList className="mx-auto mb-2 h-8 w-8 text-charcoal-soft/40" />
                    Tidak ada pesanan yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                filtered.map((order) => {
                  const buyer = users.find((u) => u.id === order.userId);
                  return (
                    <tr key={order.id} className="border-b border-mint transition last:border-0 hover:bg-warm">
                      <td className="px-4 py-3">
                        <p className="font-mono text-xs font-bold text-charcoal">{order.id}</p>
                      </td>
                      <td className="max-w-40 px-4 py-3">
                        <p className="truncate font-semibold text-charcoal">
                          {buyer?.fullName ?? "Unknown"}
                        </p>
                        <p className="truncate text-xs text-charcoal-soft">{buyer?.email ?? "—"}</p>
                      </td>
                      <td className="max-w-48 px-4 py-3">
                        <p className="truncate text-charcoal-soft">
                          {order.items.map((i) => i.name).join(", ")}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-semibold text-charcoal">{formatIDR(order.total)}</td>
                      <td className="px-4 py-3 text-xs text-charcoal-soft">
                        {formatDateTime(order.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setDetailOrder(order)}>
                            Details
                          </Button>
                          <Select
                            value={order.status}
                            onChange={(e) => {
                              const next = e.target.value as OrderStatus;
                              if (next === order.status) return;
                              setPendingChange({ order, next });
                            }}
                            aria-label={`Ubah status ${order.id}`}
                            className="w-44 rounded-full py-1.5 text-xs"
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {ORDER_STATUS_LABELS[s]}
                              </option>
                            ))}
                          </Select>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      <Modal
        open={detailOrder !== null}
        onClose={() => setDetailOrder(null)}
        title={detailOrder ? `Order ${detailOrder.id}` : ""}
        size="md"
      >
        {detailOrder && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <OrderStatusBadge status={detailOrder.status} />
              <p className="text-xs text-charcoal-soft">
                Dibuat {formatDateTime(detailOrder.createdAt)}
              </p>
            </div>
            <div className="mt-3 rounded-xl bg-warm p-4">
              <p className="text-xs uppercase tracking-wide text-charcoal-soft">Siswa</p>
              <p className="text-sm font-bold text-charcoal">
                {users.find((u) => u.id === detailOrder.userId)?.fullName ?? "Unknown"}
              </p>
            </div>
            <ul className="mt-3 divide-y divide-mint rounded-xl border border-mint-deep">
              {detailOrder.items.map((item) => (
                <li key={item.courseId} className="flex flex-wrap items-start justify-between gap-2 px-4 py-3">
                  <div>
                    <p className="text-sm font-bold text-charcoal">
                      {item.name}
                      {item.quantity > 1 && <Badge tone="mint" className="ml-2">×{item.quantity}</Badge>}
                    </p>
                    <p className="text-xs text-charcoal-soft">
                      {item.type.replace("-", " ")} · {item.meetings}x meetings · max{" "}
                      {item.maxStudents} students
                    </p>
                  </div>
                  <p className="text-sm font-bold text-charcoal">
                    {formatIDR(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            {detailOrder.notes && (
              <div className="mt-3 rounded-xl bg-mint/60 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-wide text-primary-deep/80">
                  Catatan siswa
                </p>
                <p className="mt-1 whitespace-pre-line text-sm text-charcoal-soft">
                  {detailOrder.notes}
                </p>
              </div>
            )}
            <div className="mt-3 flex justify-between rounded-xl bg-warm px-4 py-3">
              <span className="font-bold text-charcoal">Total</span>
              <span className="font-heading font-bold text-primary-deep">
                {formatIDR(detailOrder.total)}
              </span>
            </div>
          </div>
        )}
      </Modal>

      {/* Status change confirmation */}
      <ConfirmDialog
        open={pendingChange !== null}
        onClose={() => setPendingChange(null)}
        onConfirm={applyStatusChange}
        title={SENSITIVE.includes(pendingChange?.next ?? "pending") ? "Konfirmasi tindakan sensitif" : "Ubah status pesanan"}
        message={pendingChange ? statusQuestion(pendingChange.order, pendingChange.next) : ""}
        confirmLabel="Ya, Perbarui Status"
      />
    </section>
  );
}

export default function AdminOrdersClientContent() {
  return <AdminOrdersContent />;
}
