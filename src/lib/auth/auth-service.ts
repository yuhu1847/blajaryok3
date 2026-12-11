/**
 * BLAJAR.YOK — authentication service (DEMO ONLY).
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │ SECURITY NOTE: this demo stores hashed credentials in localStorage.     │
 * │ The hash below is a simple, non-cryptographic demo hash — it is NOT     │
 * │ secure and must never be used in production. A real deployment needs    │
 * │ server-side auth, proper password hashing (bcrypt/argon2), secure       │
 * │ sessions, and role-based authorization. See README → "Production path". │
 * └─────────────────────────────────────────────────────────────────────────┘
 */

import { ADMIN_CREDENTIALS } from "@/config/brand";
import { StorageKeys, readData, writeData } from "@/lib/storage/db";
import type { PublicUser, Session, User } from "@/types";

const SESSION_KEY = "session";
const SESSION_FLASH_KEY = "session_flash";

/* ── Demo password hash (cyrb53) ───────────────────────────── */

export function hashPassword(password: string): string {
  let h1 = 0xdeadbeef ^ password.length;
  let h2 = 0x41c6ce57 ^ password.length;
  for (let i = 0; i < password.length; i++) {
    const ch = password.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

/* ── Helpers ───────────────────────────────────────────────── */

function getUsers(): User[] {
  return readData<User[]>(StorageKeys.users, []);
}

function saveUsers(users: User[]): void {
  writeData(StorageKeys.users, users);
}

export function toPublicUser(user: User): PublicUser {
  const { passwordHash: _omit, ...rest } = user;
  return rest;
}

export function genId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/* ── Registration & login ──────────────────────────────────── */

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  phoneNumber?: string;
}

export type AuthResult =
  | { ok: true; user: PublicUser }
  | { ok: false; error: string };

export function registerUser(input: RegisterInput): AuthResult {
  const users = getUsers();
  const email = input.email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "Email ini sudah terdaftar. Silakan gunakan email lain atau masuk ke akunmu." };
  }

  const now = new Date().toISOString();
  const user: User = {
    id: genId("usr"),
    fullName: input.fullName.trim(),
    email,
    passwordHash: hashPassword(input.password),
    phoneNumber: input.phoneNumber?.trim() || undefined,
    role: "student",
    accountStatus: "active",
    createdAt: now,
    updatedAt: now,
  };

  saveUsers([...users, user]);
  return { ok: true, user: toPublicUser(user) };
}

export function loginUser(email: string, password: string): AuthResult {
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

  if (!user || user.passwordHash !== hashPassword(password)) {
    return { ok: false, error: "Email atau kata sandi salah. Silakan coba lagi." };
  }
  if (user.accountStatus === "inactive") {
    return { ok: false, error: "Akunmu sedang tidak aktif. Hubungi admin BLAJAR.YOK untuk bantuan." };
  }
  return { ok: true, user: toPublicUser(user) };
}

/**
 * Separate admin login with fixed demo credentials (admin / Admin@123).
 * Admin accounts cannot be created through public registration.
 */
export function loginAdmin(username: string, password: string): AuthResult {
  if (
    username.trim() !== ADMIN_CREDENTIALS.username ||
    password !== ADMIN_CREDENTIALS.password
  ) {
    return { ok: false, error: "Username atau kata sandi admin salah." };
  }
  const admin: PublicUser = {
    id: "usr-admin",
    fullName: "BLAJAR.YOK Admin",
    email: "admin@blajaryok.local",
    role: "admin",
    accountStatus: "active",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
  return { ok: true, user: admin };
}

/* ── Session management ────────────────────────────────────── */

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ??
      window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as Session;
    if (!session?.userId || !session?.role) return null;
    return session;
  } catch {
    return null;
  }
}

export function setSession(session: Session, remember: boolean): void {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(session);
  clearSession();
  if (remember) {
    window.localStorage.setItem(SESSION_KEY, raw);
  } else {
    window.sessionStorage.setItem(SESSION_KEY, raw);
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}

/** Preserve an "add to cart" intent across the login redirect. */
export function stashPendingCourse(courseId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_FLASH_KEY, courseId);
  } catch {
    /* ignore */
  }
}

export function popPendingCourse(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const id = window.sessionStorage.getItem(SESSION_FLASH_KEY);
    window.sessionStorage.removeItem(SESSION_FLASH_KEY);
    return id;
  } catch {
    return null;
  }
}

/* ── User management (student profile + admin ops) ─────────── */

export function getUserById(id: string): User | null {
  return getUsers().find((u) => u.id === id) ?? null;
}

export function updateUserProfile(
  userId: string,
  patch: Partial<Pick<User, "fullName" | "email" | "phoneNumber">>,
): AuthResult {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { ok: false, error: "Akun tidak ditemukan." };

  if (patch.email) {
    const email = patch.email.trim().toLowerCase();
    const taken = users.some((u) => u.id !== userId && u.email.toLowerCase() === email);
    if (taken) {
      return { ok: false, error: "Email sudah digunakan oleh akun lain." };
    }
  }

  const updated: User = {
    ...users[idx],
    ...patch,
    fullName: patch.fullName?.trim() ?? users[idx].fullName,
    email: patch.email ? patch.email.trim().toLowerCase() : users[idx].email,
    phoneNumber: patch.phoneNumber !== undefined ? patch.phoneNumber.trim() : users[idx].phoneNumber,
    updatedAt: new Date().toISOString(),
  };
  users[idx] = updated;
  saveUsers(users);
  return { ok: true, user: toPublicUser(updated) };
}

export function setUserStatus(userId: string, status: User["accountStatus"]): boolean {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return false;
  users[idx] = { ...users[idx], accountStatus: status, updatedAt: new Date().toISOString() };
  saveUsers(users);
  return true;
}

export function getAllUsers(): User[] {
  return getUsers();
}
