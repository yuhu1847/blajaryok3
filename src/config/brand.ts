/**
 * BLAJAR.YOK — centralized brand configuration.
 */

import type { CourseType } from "@/types";

export const BRAND = {
  name: "BLAJAR.YOK",
  shortName: "BLAJAR",
  category: "English Language Learning Platform",
  tagline: "Belajar English, Grow with Confidence!",
  supportingTagline: "Pelan-Pelan, Yang Penting Makin Jago!",
  copyright: "© 2026 BLAJAR.YOK. All Rights Reserved.",
  brandDescription:
    "BLAJAR.YOK hadir untuk membantu siapa saja belajar bahasa Inggris dengan metode yang lebih fleksibel dan menyenangkan. Kami percaya setiap orang memiliki kecepatan belajar yang berbeda, dan setiap proses kecil adalah bagian dari kemajuan.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/courses" },
  { label: "Pricing", href: "/pricing" },
  { label: "English Tips", href: "/tips" },
  { label: "Contact", href: "/contact" },
] as const;

export const COURSE_TYPE_LABELS: Record<CourseType, string> = {
  private: "Private Class",
  "semi-private": "Semi-Private Class",
  regular: "Regular Class",
};

export const COURSE_TYPE_SHORT: Record<CourseType, string> = {
  private: "Private",
  "semi-private": "Semi-Private",
  regular: "Regular",
};

export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
} as const;

export const ORDER_STATUS_FLOW = [
  "pending",
  "awaiting_payment",
  "paid",
  "confirmed",
] as const;

/** Static demonstration credentials for the admin area. */
export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "Admin@123",
} as const;

export const DEMO_STUDENT_CREDENTIALS = {
  email: "demo.student@blajaryok.id",
  password: "Student@123",
} as const;

export const STORAGE_PREFIX = "blajaryok_";
export const DATA_EVENT = "blajaryok:data-change";
