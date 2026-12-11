"use client";

import { Eye, Search, ShieldOff, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge, Button, ConfirmDialog, Modal, Select, TextInput } from "@/components/shared/ui";
import { formatDate, formatIDR } from "@/lib/format";
import { setUserStatus } from "@/lib/auth/auth-service";
import { getAllOrders } from "@/lib/orders/order-service";
import { subscribe, StorageKeys } from "@/lib/storage/db";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import { writeData } from "@/lib/storage/db";
import type { Order, User } from "@/types";

export function AdminUsersContent() {
  const mounted = useMounted();
  const users = useDbCollection<User>("users", []);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [detailUser, setDetailUser] = useState<User | null>(null);
  const [statusTarget, setStatusTarget] = useState<User | null>(null);

  const filtered = useMemo(() => {
    let list = users;
    if (roleFilter !== "all") list = list.filter((u) => u.role === roleFilter);
    if (statusFilter !== "all") list = list.filter((u) => u.accountStatus === statusFilter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (u) =>
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.phoneNumber ?? "").toLowerCase().includes(q),
      );
    }
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [users, query, statusFilter, roleFilter]);

  const userOrders = useMemo(() => {
    if (!detailUser) return [];
    return getAllOrders()
      .filter((o) => o.userId === detailUser.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [detailUser, mounted]);

  const applyStatus = () => {
    if (!statusTarget) return;
    const next = statusTarget.accountStatus === "active" ? "inactive" : "active";
    setUserStatus(statusTarget.id, next);
    window.dispatchEvent(new Event("blajaryok:users-changed"));
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            User Management
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">
            Lihat, cari, dan kelola akun terdaftar. Kata sandi tersimpan sebagai hash
            demo — <span className="font-semibold">tidak dapat dilihat dalam bentuk teks asli</span>.
          </p>
        </div>
        <Badge tone="mint">{mounted ? `${filtered.length} akun` : "..."}</Badge>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
          <TextInput
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama / email / telepon..."
            aria-label="Cari pengguna"
            className="rounded-full pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter status akun"
            className="w-44 rounded-full"
          >
            <option value="all">Semua status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <Select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter peran"
            className="w-44 rounded-full"
          >
            <option value="all">Semua peran</option>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-mint-deep bg-mint text-xs uppercase tracking-wide text-primary-deep">
                <th className="px-4 py-3 font-bold">User</th>
                <th className="px-4 py-3 font-bold">Phone</th>
                <th className="px-4 py-3 font-bold">Role</th>
                <th className="px-4 py-3 font-bold">Registered</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!mounted ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-charcoal-soft">
                    Memuat data pengguna...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-charcoal-soft">
                    Tidak ada pengguna yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id} className="border-b border-mint transition last:border-0 hover:bg-warm">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint text-xs font-bold text-primary-deep">
                          {u.fullName.slice(0, 2).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 truncate font-semibold text-charcoal">
                            {u.fullName}
                            {u.isSampleData && <Badge tone="sunny">sample</Badge>}
                          </p>
                          <p className="truncate text-xs text-charcoal-soft">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-charcoal-soft">{u.phoneNumber || "—"}</td>
                    <td className="px-4 py-3">
                      <Badge tone={u.role === "admin" ? "charcoal" : "outline"}>{u.role}</Badge>
                    </td>
                    <td className="px-4 py-3 text-charcoal-soft">{formatDate(u.createdAt)}</td>
                    <td className="px-4 py-3">
                      <Badge tone={u.accountStatus === "active" ? "mint" : "charcoal"}>
                        {u.accountStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDetailUser(u)}
                          aria-label={`Detail ${u.fullName}`}
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={
                            u.accountStatus === "active" ? "text-coral-deep hover:bg-coral/10" : "text-primary-deep hover:bg-mint"
                          }
                          onClick={() => setStatusTarget(u)}
                          aria-label={u.accountStatus === "active" ? `Nonaktifkan ${u.fullName}` : `Aktifkan ${u.fullName}`}
                        >
                          {u.accountStatus === "active" ? (
                            <ShieldOff className="h-3.5 w-3.5" />
                          ) : (
                            <ShieldCheck className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      <Modal
        open={detailUser !== null}
        onClose={() => setDetailUser(null)}
        title="User Details"
        size="md"
      >
        {detailUser && (
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
                {detailUser.fullName.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="font-heading text-base font-bold text-charcoal">
                  {detailUser.fullName}{" "}
                  {detailUser.isSampleData && <Badge tone="sunny">sample data</Badge>}
                </p>
                <p className="text-sm text-charcoal-soft">{detailUser.email}</p>
              </div>
            </div>
            <dl className="mt-4 grid gap-x-6 gap-y-2.5 rounded-xl bg-warm p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-charcoal-soft">Telepon</dt>
                <dd className="font-semibold text-charcoal">{detailUser.phoneNumber || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Peran</dt>
                <dd className="font-semibold capitalize text-charcoal">{detailUser.role}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Status akun</dt>
                <dd className="font-semibold capitalize text-charcoal">{detailUser.accountStatus}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Terdaftar</dt>
                <dd className="font-semibold text-charcoal">{formatDate(detailUser.createdAt)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-charcoal-soft">Password</dt>
                <dd className="font-mono text-xs text-charcoal-soft">
                  •••••••• (hashed — tidak dapat ditampilkan)
                </dd>
              </div>
            </dl>

            <h3 className="mt-5 font-heading text-sm font-bold text-charcoal">
              Order History ({userOrders.length})
            </h3>
            {userOrders.length === 0 ? (
              <p className="mt-2 rounded-xl border border-dashed border-mint-deep px-4 py-6 text-center text-sm text-charcoal-soft">
                Pengguna ini belum memiliki pesanan.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-mint rounded-xl border border-mint-deep">
                {userOrders.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm">
                    <div>
                      <p className="font-mono text-xs font-bold text-charcoal">{o.id}</p>
                      <p className="text-xs text-charcoal-soft">
                        {formatDate(o.createdAt)} · {o.items.length} paket
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-charcoal">{formatIDR(o.total)}</span>
                      <Badge tone={o.status === "cancelled" ? "charcoal" : "mint"}>
                        {o.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={statusTarget !== null}
        onClose={() => setStatusTarget(null)}
        onConfirm={applyStatus}
        title={
          statusTarget?.accountStatus === "active" ? "Nonaktifkan akun?" : "Aktifkan akun?"
        }
        message={
          statusTarget?.accountStatus === "active"
            ? `"${statusTarget?.fullName}" tidak akan bisa login sampai akunnya diaktifkan kembali. Lanjutkan?`
            : `"${statusTarget?.fullName}" akan bisa login kembali. Lanjutkan?`
        }
        confirmLabel="Ya, Lanjutkan"
      />
    </section>
  );
}
