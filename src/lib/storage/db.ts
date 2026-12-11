/**
 * BLAJAR.YOK — centralized localStorage data service.
 *
 * LIMITATIONS (important, also documented in the README):
 * - localStorage is per-browser. Data is NOT shared between users, devices,
 *   or browsers. It is suitable for this frontend demonstration only.
 * - All writes go through writeData so subscribers (and other tabs, via the
 *   `storage` event) are notified and the UI stays consistent.
 * - Corrupted records are caught, removed, and replaced by the fallback so
 *   the app never crashes on bad JSON.
 */

import { DATA_EVENT, STORAGE_PREFIX } from "@/config/brand";
import { SEED_FALLBACKS, SEED_VERSION } from "@/data/seed";

export const StorageKeys = {
  users: "users",
  courses: "courses",
  carts: "carts",
  orders: "orders",
  articles: "articles",
  testimonials: "testimonials",
  settings: "settings",
  seedVersion: "seed_version",
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];

function fullKey(key: string): string {
  return STORAGE_PREFIX + key;
}

/* ── Core read / write / subscribe ─────────────────────────── */

export function readData<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(fullKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch (err) {
    console.warn(`[BLAJAR.YOK] Failed to read "${key}" — using fallback.`, err);
    try {
      window.localStorage.removeItem(fullKey(key));
    } catch {
      /* ignore */
    }
    return fallback;
  }
}

export function writeData<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(fullKey(key), JSON.stringify(value));
    window.dispatchEvent(
      new CustomEvent(DATA_EVENT, { detail: { key } }),
    );
  } catch (err) {
    console.error(`[BLAJAR.YOK] Failed to write "${key}".`, err);
  }
}

/** Subscribe to changes of one key (same tab + other tabs). */
export function subscribe(key: string, onChange: () => void): () => void {
  const sameTab = (event: Event) => {
    const detail = (event as CustomEvent<{ key: string }>).detail;
    if (!detail || detail.key === key) onChange();
  };
  const crossTab = (event: StorageEvent) => {
    if (event.key === fullKey(key)) onChange();
  };
  window.addEventListener(DATA_EVENT, sameTab);
  window.addEventListener("storage", crossTab);
  return () => {
    window.removeEventListener(DATA_EVENT, sameTab);
    window.removeEventListener("storage", crossTab);
  };
}

/* ── Seeding ───────────────────────────────────────────────── */

function seedCollection<T>(key: string, seed: T, isEmpty: (v: T) => boolean) {
  // Read without assuming the seed as fallback: `null` means the key is absent.
  const existing = readData<T | null>(key, null);
  if (existing === null) {
    writeData(key, seed);
    return;
  }
  if (isEmpty(existing)) writeData(key, seed);
}

/**
 * Initialize demo data on first visit (or after a seed-version change).
 * Collections that already hold data are left untouched so user accounts,
 * carts, and orders survive page refreshes.
 */
export function initializeStorage(): void {
  if (typeof window === "undefined") return;
  const version = window.localStorage.getItem(fullKey(StorageKeys.seedVersion));

  if (version === SEED_VERSION) return;

  seedCollection(
    StorageKeys.courses,
    SEED_FALLBACKS.courses,
    (v) => !Array.isArray(v) || v.length === 0,
  );
  seedCollection(
    StorageKeys.users,
    SEED_FALLBACKS.users,
    (v) => !Array.isArray(v) || v.length === 0,
  );
  seedCollection(
    StorageKeys.orders,
    SEED_FALLBACKS.orders,
    (v) => !Array.isArray(v) || v.length === 0,
  );
  seedCollection(
    StorageKeys.articles,
    SEED_FALLBACKS.articles,
    (v) => !Array.isArray(v) || v.length === 0,
  );
  seedCollection(
    StorageKeys.testimonials,
    SEED_FALLBACKS.testimonials,
    (v) => !Array.isArray(v) || v.length === 0,
  );
  seedCollection(
    StorageKeys.settings,
    SEED_FALLBACKS.settings,
    (v) => v === null || typeof v !== "object",
  );
  seedCollection(StorageKeys.carts, {}, (v) => v === null || typeof v !== "object");

  window.localStorage.setItem(fullKey(StorageKeys.seedVersion), SEED_VERSION);
}

/** Wipe every BLAJAR.YOK record and reseed — used by "Reset demo data". */
export function resetDemoData(): void {
  if (typeof window === "undefined") return;
  const prefix = STORAGE_PREFIX;
  const doomed: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(prefix)) doomed.push(k);
  }
  doomed.forEach((k) => window.localStorage.removeItem(k));
  initializeStorage();
  window.dispatchEvent(new CustomEvent(DATA_EVENT, { detail: { key: "*" } }));
}
