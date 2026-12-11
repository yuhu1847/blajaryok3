/**
 * BLAJAR.YOK — shared, type-safe data structures.
 *
 * All persistence is browser-side (localStorage) for this demo version,
 * so every entity is a plain serializable interface.
 */

export type UserRole = "student" | "admin";
export type AccountStatus = "active" | "inactive";
export type CourseType = "private" | "semi-private" | "regular";
export type OrderStatus =
  | "pending"
  | "awaiting_payment"
  | "paid"
  | "confirmed"
  | "cancelled";
export type PublishStatus = "published" | "draft";
export type TestimonialStatus = "published" | "hidden";

/* ── Users ─────────────────────────────────────────────────── */

export interface User {
  id: string;
  fullName: string;
  email: string;
  /** Demo-only representation — see lib/auth/auth-service.ts for caveats. */
  passwordHash: string;
  phoneNumber?: string;
  role: UserRole;
  accountStatus: AccountStatus;
  /** Marks records inserted by the demo seeder. */
  isSampleData?: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Safe subset that may travel through React state. */
export type PublicUser = Omit<User, "passwordHash">;

/* ── Courses ───────────────────────────────────────────────── */

export interface Course {
  id: string;
  name: string;
  description: string;
  type: CourseType;
  /** Maximum students in the class (1 for private). */
  maxStudents: number;
  /** Number of meetings included in the package. */
  meetings: number;
  /** Price in IDR. For semi-private this is per student. */
  price: number;
  /** Selling points, one string per benefit. */
  benefits: string[];
  status: AccountStatus;
  createdAt: string;
  updatedAt: string;
}

/* ── Cart ──────────────────────────────────────────────────── */

export interface CartItem {
  courseId: string;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  updatedAt: string;
}

export type CartMap = Record<string, Cart>;

/* ── Orders ────────────────────────────────────────────────── */

export interface OrderItem {
  /** Snapshot of the course at purchase time. */
  courseId: string;
  name: string;
  type: CourseType;
  meetings: number;
  maxStudents: number;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/* ── Microblog ─────────────────────────────────────────────── */

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  /** Optional remote image URL; a branded fallback is shown when empty. */
  imageUrl?: string;
  publicationDate: string;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

/* ── Testimonials ──────────────────────────────────────────── */

export interface Testimonial {
  id: string;
  /** Display name or sample label, e.g. "Demo — Sari, University Student". */
  name: string;
  content: string;
  /** 1–5 stars. */
  rating: number;
  status: TestimonialStatus;
  /** True → clearly labelled as demonstration content, not a verified review. */
  isDemoContent: boolean;
  createdAt: string;
  updatedAt: string;
}

/* ── Website settings ──────────────────────────────────────── */

export interface SiteSettings {
  brandName: string;
  tagline: string;
  mainTagline: string;
  heroHeadline: string;
  heroDescription: string;
  aboutTitle: string;
  aboutDescription: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialInstagram: string;
  socialYoutube: string;
  socialTiktok: string;
  /** When false, each package can only be added once per cart (default). */
  allowMultipleEnrollment: boolean;
}

/* ── Session ───────────────────────────────────────────────── */

export interface Session {
  userId: string;
  role: UserRole;
  createdAt: string;
}

/* ── Misc UI helpers ───────────────────────────────────────── */

export interface ValidationResult {
  ok: boolean;
  message?: string;
}
