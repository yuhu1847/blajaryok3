"use client";

import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { Badge, Button, ConfirmDialog, EmptyState, buttonClasses } from "@/components/shared/ui";
import { RequireStudent } from "@/components/shared/guards";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { COURSE_TYPE_LABELS } from "@/config/brand";
import { capacityLabel, formatIDR } from "@/lib/format";
import { multipleEnrollmentAllowed } from "@/lib/cart/cart-service";
import { useMounted } from "@/lib/storage/hooks";

function CartContent() {
  const { items, subtotal, total, removeItem, clear, updateQuantity } = useCart();
  const { user } = useAuth();
  const toast = useToast();
  const mounted = useMounted();
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);
  const allowMultiple = mounted && multipleEnrollmentAllowed();

  if (!mounted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="h-64 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="rounded-xl2 border border-mint-deep bg-white shadow-card">
          <EmptyState
            mascotSize={170}
            title="Your Cart is Empty"
            description="Keranjangmu masih kosong. Yuk jelajahi paket kelas dan temukan gaya belajar yang paling cocok buatmu!"
            action={
              <Link href="/courses" className={buttonClasses("primary", "lg")}>
                <ShoppingCart className="h-4 w-4" />
                Browse Courses
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px]">
      {/* Items */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-charcoal">
            Paket di Keranjang ({items.length})
          </h2>
          <Button variant="ghost" size="sm" onClick={() => setConfirmClear(true)}>
            <Trash2 className="h-3.5 w-3.5" />
            Clear Cart
          </Button>
        </div>

        <ul className="mt-4 space-y-4">
          {items.map(({ course, quantity }) => (
            <li
              key={course.id}
              className="flex flex-col gap-4 rounded-xl2 border border-mint-deep bg-white p-5 shadow-card sm:flex-row sm:items-center"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-mint">
                <ShoppingCart className="h-7 w-7 text-primary" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-charcoal">{course.name}</h3>
                <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-charcoal-soft">
                  <span>{COURSE_TYPE_LABELS[course.type]}</span>
                  <span>· {course.meetings}x meetings</span>
                  <span>· {capacityLabel(course.type, course.maxStudents)}</span>
                  {course.type === "semi-private" && (
                    <span className="font-semibold text-coral-deep">per student</span>
                  )}
                </p>
                <p className="mt-1.5 text-sm font-bold text-primary-deep">
                  {formatIDR(course.price)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-mint-deep">
                  <button
                    onClick={() => updateQuantity(course.id, quantity - 1)}
                    disabled={!allowMultiple || quantity <= 1}
                    aria-label="Kurangi jumlah"
                    className="p-2 text-charcoal-soft transition hover:text-primary disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-charcoal">
                    {quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(course.id, quantity + 1)}
                    disabled={!allowMultiple || quantity >= 5}
                    aria-label="Tambah jumlah"
                    className="p-2 text-charcoal-soft transition hover:text-primary disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="w-28 text-right text-sm font-bold text-charcoal">
                  {formatIDR(course.price * quantity)}
                </p>

                <button
                  onClick={() => setConfirmRemove(course.id)}
                  aria-label={`Hapus ${course.name} dari keranjang`}
                  className="rounded-full p-2 text-charcoal-soft/70 transition hover:bg-coral/10 hover:text-coral-deep"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-between">
          <Link href="/courses" className={buttonClasses("outline", "md")}>
            Continue Shopping
          </Link>
          <Button
            variant="ghost"
            size="md"
            onClick={() =>
              toast.info("Keranjang diperbarui", "Total harga sudah disesuaikan.")
            }
          >
            Update Cart
          </Button>
        </div>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-xl2 border border-mint-deep bg-white p-6 shadow-card lg:sticky lg:top-20">
        <h2 className="font-heading text-lg font-bold text-charcoal">Ringkasan</h2>
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Subtotal</dt>
            <dd className="font-semibold text-charcoal">{formatIDR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal-soft">Biaya admin</dt>
            <dd className="font-semibold text-charcoal">Rp0</dd>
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

        {!allowMultiple && (
          <p className="mt-3 text-[11px] leading-relaxed text-charcoal-soft">
            Satu pendaftaran per paket. Quantity mengikuti konfigurasi bisnis saat ini.
          </p>
        )}

        <Link
          href="/checkout"
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-deep ${""}`}
        >
          Proceed to Checkout
          <ArrowRight className="h-4 w-4" />
        </Link>

        <p className="mt-3 text-center text-[11px] text-charcoal-soft">
          Masuk sebagai <span className="font-semibold">{user?.fullName}</span> —
          keranjang ini terpisah dari pengguna lain.
        </p>
      </aside>

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={() => {
          clear();
          toast.success("Keranjang dibersihkan", "Semua paket dihapus dari keranjangmu.");
        }}
        title="Kosongkan keranjang?"
        message="Semua paket di keranjang akan dihapus. Lanjutkan?"
        confirmLabel="Ya, Kosongkan"
      />
      <ConfirmDialog
        open={confirmRemove !== null}
        onClose={() => setConfirmRemove(null)}
        onConfirm={() => {
          if (confirmRemove) {
            const removed = items.find((i) => i.course.id === confirmRemove);
            removeItem(confirmRemove);
            toast.success(
              "Paket dihapus",
              removed ? `${removed.course.name} dikeluarkan dari keranjang.` : undefined,
            );
          }
        }}
        title="Hapus paket ini?"
        message="Paket akan dihapus dari keranjang. Kamu bisa menambahkannya lagi kapan saja."
        confirmLabel="Ya, Hapus"
      />
    </div>
  );
}

export default function CartClientPage() {
  return (
    <RequireStudent>
      <section className="bg-warm py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
              <ShoppingCart className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-heading text-2xl font-bold text-charcoal">
                My Cart
              </h1>
              <p className="text-sm text-charcoal-soft">
                Tinjau paket pilihanmu sebelum checkout.
              </p>
            </div>
          </div>
          <CartContent />
        </div>
      </section>
    </RequireStudent>
  );
}
