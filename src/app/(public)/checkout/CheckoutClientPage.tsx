"use client";

import { ClipboardList, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { RequireStudent } from "@/components/shared/guards";
import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { Badge, Button, EmptyState, Field, TextArea } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { createOrder } from "@/lib/orders/order-service";
import { COURSE_TYPE_LABELS } from "@/config/brand";
import { capacityLabel, formatIDR } from "@/lib/format";
import { useMounted } from "@/lib/storage/hooks";

function CheckoutContent() {
  const { items, subtotal, total } = useCart();
  const { user } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const mounted = useMounted();
  const [notes, setNotes] = useState("");
  const [placing, setPlacing] = useState(false);

  if (!mounted) {
    return <div className="h-72 animate-pulse rounded-xl2 border border-mint bg-mint/40" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl2 border border-mint-deep bg-white shadow-card">
        <EmptyState
          mascotSize={150}
          title="Keranjangmu kosong"
          description="Tidak ada paket untuk di-checkout. Pilih dulu paket kelas favoritmu, ya!"
          action={
            <Link href="/courses" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-deep">
              <ShoppingCart className="h-4 w-4" />
              Browse Courses
            </Link>
          }
        />
      </div>
    );
  }

  const handlePlaceOrder = () => {
    if (!user) return;
    setPlacing(true);
    window.setTimeout(() => {
      const res = createOrder(user.id, notes);
      if (!res.ok) {
        toast.error("Pesanan gagal dibuat", res.error);
        setPlacing(false);
        return;
      }
      toast.success(
        "Pesanan berhasil dibuat!",
        `Nomor pesanan ${res.order.id} tersimpan dengan status Pending.`,
      );
      router.push(`/checkout/success?order=${encodeURIComponent(res.order.id)}`);
    }, 500);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-5">
        {/* Student info */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-charcoal">
            <UserRound className="h-4.5 w-4.5 text-primary" />
            Informasi Siswa
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-charcoal-soft">Nama</dt>
              <dd className="mt-0.5 font-semibold text-charcoal">{user?.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-charcoal-soft">Email</dt>
              <dd className="mt-0.5 font-semibold text-charcoal">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-charcoal-soft">
                Nomor telepon
              </dt>
              <dd className="mt-0.5 font-semibold text-charcoal">
                {user?.phoneNumber || <span className="text-charcoal-soft">Belum diisi</span>}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-charcoal-soft">
            Data salah? Perbaiki di{" "}
            <Link href="/dashboard/profile" className="font-semibold text-primary-deep hover:underline">
              halaman profil
            </Link>
            .
          </p>
        </div>

        {/* Selected packages */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-charcoal">
            <ShoppingCart className="h-4.5 w-4.5 text-primary" />
            Paket Terpilih ({items.length})
          </h2>
          <ul className="mt-4 divide-y divide-mint">
            {items.map(({ course, quantity }) => (
              <li key={course.id} className="flex items-start justify-between gap-4 py-3.5">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal">{course.name}</p>
                  <p className="mt-1 flex flex-wrap gap-x-2 text-xs text-charcoal-soft">
                    <Badge tone="mint">{COURSE_TYPE_LABELS[course.type]}</Badge>
                    <span>{course.meetings}x meetings</span>
                    <span>· {capacityLabel(course.type, course.maxStudents)}</span>
                    {quantity > 1 && <span>· qty {quantity}</span>}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold text-charcoal">
                  {formatIDR(course.price * quantity)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Notes */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-charcoal">
            <ClipboardList className="h-4.5 w-4.5 text-primary" />
            Catatan Pendaftaran (Opsional)
          </h2>
          <div className="mt-3">
            <Field label="Enrollment notes" htmlFor="notes" hint="Contoh: target belajar, jadwal yang diinginkan, atau level bahasa Inggrismu saat ini.">
              <TextArea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tulis catatan untuk tim BLAJAR.YOK..."
                maxLength={500}
              />
            </Field>
          </div>
        </div>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-xl2 border border-mint-deep bg-white p-6 shadow-card lg:sticky lg:top-20">
        <h2 className="font-heading text-lg font-bold text-charcoal">Ringkasan Pesanan</h2>
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Jumlah paket</dt>
            <dd className="font-semibold text-charcoal">{items.length}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Subtotal</dt>
            <dd className="font-semibold text-charcoal">{formatIDR(subtotal)}</dd>
          </div>
          <div className="border-t border-dashed border-mint-deep pt-3">
            <div className="flex items-baseline justify-between">
              <dt className="font-bold text-charcoal">Total</dt>
              <dd className="font-heading text-xl font-bold text-primary-deep">
                {formatIDR(total)}
              </dd>
            </div>
          </div>
        </dl>

        <Button
          onClick={handlePlaceOrder}
          loading={placing}
          className="mt-5 w-full"
          size="lg"
        >
          Place Order
        </Button>

        <p className="mt-3 text-[11px] leading-relaxed text-charcoal-soft">
          Versi demo ini <span className="font-semibold text-charcoal">belum terhubung
          ke payment gateway</span>. Setelah pesanan dibuat, statusnya Pending dan akan
          diproses admin secara manual.
        </p>
      </aside>
    </div>
  );
}

export default function CheckoutClientPage() {
  return (
    <RequireStudent>
      <section className="bg-warm py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
              <ClipboardList className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-heading text-2xl font-bold text-charcoal">Checkout</h1>
              <p className="text-sm text-charcoal-soft">
                Periksa pesananmu sebelum menekan Place Order.
              </p>
            </div>
          </div>
          <CheckoutContent />
        </div>
      </section>
    </RequireStudent>
  );
}
