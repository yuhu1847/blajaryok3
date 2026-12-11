/**
 * BLAJAR.YOK — order service.
 *
 * Orders are created from the cart, persisted per user, and carry a snapshot
 * of each course so later course edits/deletions never corrupt history.
 * Orders are NEVER marked as paid automatically — admin does it manually.
 * No payment gateway is integrated in this demo version.
 */

import { ORDER_STATUS_LABELS } from "@/config/brand";
import { StorageKeys, readData, writeData } from "@/lib/storage/db";
import { clearCart, getCart } from "@/lib/cart/cart-service";
import type { Course, Order, OrderItem, OrderStatus } from "@/types";

/* ── Queries ───────────────────────────────────────────────── */

export function getAllOrders(): Order[] {
  return readData<Order[]>(StorageKeys.orders, []);
}

export function getOrdersByUser(userId: string | null): Order[] {
  if (!userId) return [];
  return getAllOrders()
    .filter((o) => o.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getOrderById(orderId: string): Order | null {
  return getAllOrders().find((o) => o.id === orderId) ?? null;
}

/* ── Order creation ────────────────────────────────────────── */

function generateOrderId(existing: Order[]): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let attempt = 0;
  do {
    let suffix = "";
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    const id = `BY-${yy}${mm}${dd}-${suffix}`;
    if (!existing.some((o) => o.id === id)) return id;
    attempt++;
  } while (attempt < 20);
  return `BY-${yy}${mm}${dd}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export type CreateOrderResult =
  | { ok: true; order: Order }
  | { ok: false; error: string };

export function createOrder(userId: string, notes?: string): CreateOrderResult {
  const cart = getCart(userId);
  if (!cart || cart.items.length === 0) {
    return { ok: false, error: "Keranjangmu masih kosong. Pilih paket kelas terlebih dahulu." };
  }

  const courses = readData<Course[]>(StorageKeys.courses, []);
  const items: OrderItem[] = [];
  for (const entry of cart.items) {
    const course = courses.find((c) => c.id === entry.courseId);
    if (!course) {
      return { ok: false, error: "Salah satu paket tidak lagi tersedia. Perbarui keranjangmu." };
    }
    if (course.status !== "active") {
      return { ok: false, error: `Paket "${course.name}" sedang tidak tersedia. Hapus dari keranjang untuk melanjutkan.` };
    }
    items.push({
      courseId: course.id,
      name: course.name,
      type: course.type,
      meetings: course.meetings,
      maxStudents: course.maxStudents,
      price: course.price,
      quantity: entry.quantity,
    });
  }

  const orders = getAllOrders();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const now = new Date().toISOString();

  const order: Order = {
    id: generateOrderId(orders),
    userId,
    items,
    subtotal,
    total: subtotal,
    status: "pending",
    notes: notes?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  writeData(StorageKeys.orders, [order, ...orders]);
  clearCart(userId); // cart is cleared only after the order is saved
  return { ok: true, order };
}

/* ── Status transitions (admin actions) ────────────────────── */

export function updateOrderStatus(orderId: string, status: OrderStatus): Order | null {
  const orders = getAllOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], status, updatedAt: new Date().toISOString() };
  writeData(StorageKeys.orders, orders);
  return orders[idx];
}

export const CANCELABLE_STATUSES: OrderStatus[] = ["pending", "awaiting_payment"];

/** Aggregated enrollment count per course across all orders (admin insight). */
export function getCoursePopularity(): Record<string, number> {
  const popularity: Record<string, number> = {};
  getAllOrders().forEach((order) => {
    if (order.status === "cancelled") return;
    order.items.forEach((item) => {
      popularity[item.courseId] = (popularity[item.courseId] ?? 0) + item.quantity;
    });
  });
  return popularity;
}

export function statusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}
