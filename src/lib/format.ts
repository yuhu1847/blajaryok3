/**
 * Formatting helpers shared across the app.
 */

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/** Rp1.000.000 */
export function formatIDR(amount: number): string {
  return idrFormatter.format(amount).replace(/\s/g, "");
}

/** Compact price for cards: Rp1.000.000 */
export function formatPrice(amount: number): string {
  return formatIDR(amount);
}

/** 12 Desember 2025 */
export function formatDate(iso: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** 12 Des 2025, 14:30 */
export function formatDateTime(iso: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }) + ", " + d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

/** "2–3 students" style capacity label derived from type + max students. */
export function capacityLabel(
  type: "private" | "semi-private" | "regular",
  maxStudents: number,
): string {
  if (type === "private") return "1 student";
  if (type === "semi-private" && maxStudents >= 3) return "2–3 students";
  if (type === "regular" && maxStudents >= 7) return "5–7 students";
  return `up to ${maxStudents} students`;
}

/** "2–3" style label for the pricing table. */
export function capacityShort(
  type: "private" | "semi-private" | "regular",
  maxStudents: number,
): string {
  if (type === "private") return "1";
  if (type === "semi-private" && maxStudents >= 3) return "2–3";
  if (type === "regular" && maxStudents >= 7) return "5–7";
  return `${maxStudents}`;
}

export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

export function initials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
