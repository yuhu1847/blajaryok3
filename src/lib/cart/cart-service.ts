/**
 * BLAJAR.YOK — cart service.
 *
 * Carts are isolated per user (CartMap keyed by userId) and persisted in
 * localStorage so they survive page refreshes in the demo environment.
 */

import { StorageKeys, readData, writeData } from "@/lib/storage/db";
import { readData as readSetting } from "@/lib/storage/db";
import type { Cart, CartItem, CartMap, Course } from "@/types";

function getCarts(): CartMap {
  return readData<CartMap>(StorageKeys.carts, {});
}

function saveCarts(carts: CartMap): void {
  writeData(StorageKeys.carts, carts);
}

export function getCart(userId: string | null): Cart | null {
  if (!userId) return null;
  return getCarts()[userId] ?? null;
}

export function emptyCart(userId: string): Cart {
  return { userId, items: [], updatedAt: new Date().toISOString() };
}

export function getCartCount(userId: string | null): number {
  if (!userId) return 0;
  return getCart(userId)?.items.length ?? 0;
}

/** Whether the business config allows multiple enrollments of one package. */
export function multipleEnrollmentAllowed(): boolean {
  const settings = readSetting<{ allowMultipleEnrollment?: boolean }>(
    StorageKeys.settings,
    {},
  );
  return settings.allowMultipleEnrollment === true;
}

const MAX_QTY = 5;

export type AddToCartResult =
  | { ok: true; cart: Cart }
  | { ok: false; error: "not_found" | "inactive" | "duplicate" | "max_qty" };

export function addToCart(userId: string, courseId: string): AddToCartResult {
  const courses = readData<Course[]>(StorageKeys.courses, []);
  const course = courses.find((c) => c.id === courseId);
  if (!course) return { ok: false, error: "not_found" };
  if (course.status !== "active") return { ok: false, error: "inactive" };

  const carts = getCarts();
  const cart = carts[userId] ?? emptyCart(userId);
  const allowMultiple = multipleEnrollmentAllowed();

  const existing = cart.items.find((i) => i.courseId === courseId);
  if (existing) {
    if (!allowMultiple) {
      return { ok: false, error: "duplicate" };
    }
    if (existing.quantity >= MAX_QTY) {
      return { ok: false, error: "max_qty" };
    }
    existing.quantity += 1;
  } else {
    const item: CartItem = {
      courseId,
      quantity: 1,
      addedAt: new Date().toISOString(),
    };
    cart.items.push(item);
  }

  cart.updatedAt = new Date().toISOString();
  carts[userId] = cart;
  saveCarts(carts);
  return { ok: true, cart };
}

export function updateCartItemQuantity(
  userId: string,
  courseId: string,
  quantity: number,
): Cart | null {
  const carts = getCarts();
  const cart = carts[userId];
  if (!cart) return null;

  const safeQty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity)));
  cart.items = cart.items.map((i) =>
    i.courseId === courseId ? { ...i, quantity: safeQty } : i,
  );
  cart.updatedAt = new Date().toISOString();
  carts[userId] = cart;
  saveCarts(carts);
  return cart;
}

export function removeFromCart(userId: string, courseId: string): Cart | null {
  const carts = getCarts();
  const cart = carts[userId];
  if (!cart) return null;
  cart.items = cart.items.filter((i) => i.courseId !== courseId);
  cart.updatedAt = new Date().toISOString();
  carts[userId] = cart;
  saveCarts(carts);
  return cart;
}

export function clearCart(userId: string): void {
  const carts = getCarts();
  if (!carts[userId]) return;
  carts[userId] = { ...carts[userId], items: [], updatedAt: new Date().toISOString() };
  saveCarts(carts);
}

export interface DetailedCartItem {
  course: Course;
  quantity: number;
}

/** Hydrate cart items with course data; silently drops deleted courses. */
export function getDetailedCart(userId: string | null): DetailedCartItem[] {
  if (!userId) return [];
  const cart = getCart(userId);
  if (!cart || cart.items.length === 0) return [];
  const courses = readData<Course[]>(StorageKeys.courses, []);
  const detailed: DetailedCartItem[] = [];
  cart.items.forEach((item) => {
    const course = courses.find((c) => c.id === item.courseId);
    if (course) detailed.push({ course, quantity: item.quantity });
  });
  return detailed;
}

export function cartTotals(items: DetailedCartItem[]): { subtotal: number; total: number } {
  const subtotal = items.reduce((sum, i) => sum + i.course.price * i.quantity, 0);
  return { subtotal, total: subtotal };
}
