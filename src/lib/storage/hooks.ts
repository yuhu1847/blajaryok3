"use client";

import { useEffect, useState } from "react";

import { SEED_FALLBACKS } from "@/data/seed";
import { readData, subscribe, StorageKeys } from "@/lib/storage/db";
import type { SiteSettings } from "@/types";

export const DEFAULT_SETTINGS: SiteSettings = SEED_FALLBACKS.settings;

/**
 * React state bound to a localStorage collection. Returns `fallback` during
 * SSR/prerender and the stored value once mounted (avoids hydration
 * mismatches). Re-renders when the key changes in this tab or another.
 */
export function useDbCollection<T>(key: string, fallback: T[]): T[] {
  const [items, setItems] = useState<T[]>(fallback);

  useEffect(() => {
    setItems(readData<T[]>(key, fallback));
    return subscribe(key, () => setItems(readData<T[]>(key, fallback)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return items;
}

/**
 * React state bound to a single localStorage record (settings, carts...).
 */
export function useDbRecord<T>(
  key: string,
  fallback: T,
  isEqualToFallback: (v: T) => boolean = () => false,
): [T, (next: T) => void] {
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    setValue(readData<T>(key, fallback));
    return subscribe(key, () => setValue(readData<T>(key, fallback)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = (next: T) => {
    setValue(next);
  };

  return [value, update];
}

/** True once the component has mounted on the client. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Site settings bound to localStorage. During SSR/prerender this returns the
 * default seed settings; after mount it reflects the admin-edited values.
 */
export function useSettings(): SiteSettings {
  const [value, setValue] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    setValue(readData<SiteSettings>(StorageKeys.settings, DEFAULT_SETTINGS));
    return subscribe(StorageKeys.settings, () =>
      setValue(readData<SiteSettings>(StorageKeys.settings, DEFAULT_SETTINGS)),
    );
  }, []);

  return value;
}
