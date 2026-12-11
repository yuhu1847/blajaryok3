"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useAuth } from "@/contexts/AuthContext";
import {
  addToCart as svcAddToCart,
  cartTotals,
  clearCart as svcClearCart,
  getDetailedCart,
  removeFromCart as svcRemoveFromCart,
  updateCartItemQuantity as svcUpdateQty,
  type DetailedCartItem,
} from "@/lib/cart/cart-service";
import { subscribe } from "@/lib/storage/db";

export interface AddResult {
  ok: boolean;
  code?: "duplicate" | "inactive" | "not_found" | "max_qty";
}

interface CartContextValue {
  items: DetailedCartItem[];
  count: number;
  subtotal: number;
  total: number;
  addCourse: (courseId: string) => AddResult;
  updateQuantity: (courseId: string, quantity: number) => void;
  removeItem: (courseId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const userId = user?.role === "student" ? user.id : null;
  const [items, setItems] = useState<DetailedCartItem[]>([]);

  const refresh = useCallback(() => {
    setItems(getDetailedCart(userId));
  }, [userId]);

  useEffect(() => {
    refresh();
    const unsubCarts = subscribe("carts", refresh);
    const unsubCourses = subscribe("courses", refresh);
    return () => {
      unsubCarts();
      unsubCourses();
    };
  }, [refresh]);

  const addCourse = useCallback(
    (courseId: string): AddResult => {
      if (!userId) return { ok: false, code: "not_found" };
      const res = svcAddToCart(userId, courseId);
      if (res.ok) return { ok: true };
      return { ok: false, code: res.error };
    },
    [userId],
  );

  const updateQuantity = useCallback(
    (courseId: string, quantity: number) => {
      if (!userId) return;
      svcUpdateQty(userId, courseId, quantity);
      refresh();
    },
    [userId, refresh],
  );

  const removeItem = useCallback(
    (courseId: string) => {
      if (!userId) return;
      svcRemoveFromCart(userId, courseId);
      refresh();
    },
    [userId, refresh],
  );

  const clear = useCallback(() => {
    if (!userId) return;
    svcClearCart(userId);
    refresh();
  }, [userId, refresh]);

  const { subtotal, total } = useMemo(() => cartTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      total,
      addCourse,
      updateQuantity,
      removeItem,
      clear,
    }),
    [items, subtotal, total, addCourse, updateQuantity, removeItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
