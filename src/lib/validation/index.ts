/**
 * BLAJAR.YOK — input validation helpers.
 * All messages are user-facing (Bahasa Indonesia).
 */

import type { ValidationResult } from "@/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s()-]{8,20}$/;

export function validateEmail(email: string): ValidationResult {
  const value = email.trim();
  if (!value) return { ok: false, message: "Email wajib diisi." };
  if (!EMAIL_RE.test(value)) return { ok: false, message: "Format email tidak valid (contoh: nama@email.com)." };
  return { ok: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) return { ok: false, message: "Kata sandi wajib diisi." };
  if (password.length < 8) return { ok: false, message: "Kata sandi minimal 8 karakter." };
  if (password.length > 72) return { ok: false, message: "Kata sandi maksimal 72 karakter." };
  return { ok: true };
}

export function validateName(name: string): ValidationResult {
  const value = name.trim();
  if (!value) return { ok: false, message: "Nama lengkap wajib diisi." };
  if (value.length < 2) return { ok: false, message: "Nama lengkap minimal 2 karakter." };
  if (value.length > 80) return { ok: false, message: "Nama lengkap maksimal 80 karakter." };
  return { ok: true };
}

export function validatePhone(phone: string): ValidationResult {
  const value = phone.trim();
  if (!value) return { ok: true }; // optional
  if (!PHONE_RE.test(value)) {
    return { ok: false, message: "Nomor telepon tidak valid (hanya angka, spasi, atau + - ( ))." };
  }
  return { ok: true };
}

export function validateConfirmPassword(password: string, confirm: string): ValidationResult {
  if (!confirm) return { ok: false, message: "Konfirmasi kata sandi wajib diisi." };
  if (password !== confirm) return { ok: false, message: "Konfirmasi kata sandi tidak sama." };
  return { ok: true };
}

export interface RegistrationForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
}

/** Returns a map of field → error message; empty when valid. */
export function validateRegistration(form: RegistrationForm): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = validateName(form.fullName);
  const email = validateEmail(form.email);
  const password = validatePassword(form.password);
  const confirm = validateConfirmPassword(form.password, form.confirmPassword);
  const phone = validatePhone(form.phoneNumber);
  if (!name.ok) errors.fullName = name.message!;
  if (!email.ok) errors.email = email.message!;
  if (!password.ok) errors.password = password.message!;
  if (!confirm.ok) errors.confirmPassword = confirm.message!;
  if (!phone.ok) errors.phoneNumber = phone.message!;
  return errors;
}

export interface ProfileForm {
  fullName: string;
  email: string;
  phoneNumber: string;
}

export function validateProfile(form: ProfileForm): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = validateName(form.fullName);
  const email = validateEmail(form.email);
  const phone = validatePhone(form.phoneNumber);
  if (!name.ok) errors.fullName = name.message!;
  if (!email.ok) errors.email = email.message!;
  if (!phone.ok) errors.phoneNumber = phone.message!;
  return errors;
}

export function validateCourseForm(form: {
  name: string;
  description: string;
  maxStudents: number;
  meetings: number;
  price: number;
  benefits: string[];
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.name.trim()) errors.name = "Nama paket wajib diisi.";
  if (!form.description.trim()) errors.description = "Deskripsi wajib diisi.";
  if (!Number.isFinite(form.maxStudents) || form.maxStudents < 1 || form.maxStudents > 30) {
    errors.maxStudents = "Jumlah siswa maksimal harus 1–30.";
  }
  if (!Number.isFinite(form.meetings) || form.meetings < 1 || form.meetings > 100) {
    errors.meetings = "Jumlah pertemuan harus 1–100.";
  }
  if (!Number.isFinite(form.price) || form.price < 0) {
    errors.price = "Harga tidak valid.";
  }
  return errors;
}

export function validateArticleForm(form: {
  title: string;
  description: string;
  content: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.title.trim()) errors.title = "Judul wajib diisi.";
  if (!form.description.trim()) errors.description = "Deskripsi wajib diisi.";
  if (!form.content.trim()) errors.content = "Konten artikel wajib diisi.";
  return errors;
}
