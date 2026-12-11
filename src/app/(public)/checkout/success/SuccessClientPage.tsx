"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ClipboardList, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { RequireStudent } from "@/components/shared/guards";
import { Floating, TurtleMascot } from "@/components/shared/TurtleMascot";
import { OrderStatusBadge, Button, buttonClasses } from "@/components/shared/ui";
import { formatDateTime, formatIDR } from "@/lib/format";
import { getOrderById } from "@/lib/orders/order-service";
import { useMounted } from "@/lib/storage/hooks";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const mounted = useMounted();
  const reduce = useReducedMotion();

  const order = useMemo(
    () => (orderId ? getOrderById(orderId) : null),
    [orderId],
  );

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6">
      <motion.div
        initial={reduce ? {} : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card"
      >
        <div className="relative bg-gradient-to-b from-mint to-white px-6 pb-4 pt-10 text-center">
          <Floating duration={3.4} className="mx-auto w-fit">
            <TurtleMascot size={150} mood="happy" />
          </Floating>
          <motion.span
            initial={reduce ? {} : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 16 }}
            className="absolute right-6 top-6 text-primary"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.span>
        </div>

        <div className="px-6 pb-8 pt-2 text-center sm:px-10">
          <h1 className="font-heading text-2xl font-bold text-charcoal">
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal-soft">
            Pesanan berhasil dibuat. Silakan pantau status pendaftaran melalui
            dashboard akun Anda.
          </p>

          {order ? (
            <div className="mt-6 rounded-xl2 border border-mint-deep bg-warm p-5 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-charcoal-soft">
                    Nomor pesanan
                  </p>
                  <p className="font-mono text-sm font-bold text-charcoal">{order.id}</p>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="mt-3 space-y-1.5 border-t border-dashed border-mint-deep pt-3">
                {order.items.map((item) => (
                  <div key={item.courseId} className="flex justify-between text-sm">
                    <span className="text-charcoal-soft">
                      {item.name}
                      {item.quantity > 1 && ` ×${item.quantity}`}
                    </span>
                    <span className="font-semibold text-charcoal">
                      {formatIDR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-mint pt-2 text-sm">
                  <span className="font-bold text-charcoal">Total</span>
                  <span className="font-heading font-bold text-primary-deep">
                    {formatIDR(order.total)}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-charcoal-soft">
                Dibuat {formatDateTime(order.createdAt)} · status saat ini:{" "}
                <span className="font-semibold">Pending</span> — menunggu konfirmasi
                admin.
              </p>
            </div>
          ) : !mounted ? (
            <div className="mt-6 h-28 animate-pulse rounded-xl2 bg-mint/50" />
          ) : (
            <p className="mt-4 text-sm text-charcoal-soft">
              Detail pesanan tidak ditemukan. Kamu bisa membukanya dari My Orders di
              dashboard.
            </p>
          )}

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={`/dashboard/orders${order ? `?highlight=${order.id}` : ""}`} className={buttonClasses("primary", "md")}>
              <ClipboardList className="h-4 w-4" />
              View Order Details
            </Link>
            <Link href="/dashboard" className={buttonClasses("outline", "md")}>
              <LayoutDashboard className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-charcoal-soft/80">
            Versi demo ini belum terhubung ke payment gateway — tidak ada pembayaran
            otomatis. Admin akan memperbarui status pesananmu secara manual.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutSuccessClientPage() {
  return (
    <RequireStudent>
      <section className="bg-warm py-12 sm:py-16">
        <SuccessContent />
      </section>
    </RequireStudent>
  );
}
