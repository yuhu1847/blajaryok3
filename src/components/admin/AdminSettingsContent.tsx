"use client";

import { Save, RotateCcw, Info } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge, Button, ConfirmDialog, Field, TextArea, TextInput } from "@/components/shared/ui";
import { useToast } from "@/contexts/ToastContext";
import { DEFAULT_SETTINGS } from "@/lib/storage/hooks";
import { readData, resetDemoData, subscribe, StorageKeys, writeData } from "@/lib/storage/db";
import type { SiteSettings } from "@/types";

export function AdminSettingsContent() {
  const toast = useToast();
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [mounted, setMounted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setForm(readData<SiteSettings>(StorageKeys.settings, DEFAULT_SETTINGS));
    setMounted(true);
    const unsub = subscribe(StorageKeys.settings, () =>
      setForm(readData<SiteSettings>(StorageKeys.settings, DEFAULT_SETTINGS)),
    );
    return unsub;
  }, []);

  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      writeData(StorageKeys.settings, form);
      setSaving(false);
      toast.success("Pengaturan tersimpan", "Perubahan langsung tampil di halaman publik.");
    }, 300);
  };

  const handleReset = () => {
    resetDemoData();
    // The page will re-read settings via the subscription; force session out too.
    toast.info(
      "Data demo direset",
      "Semua data kembali ke kondisi awal. Kamu perlu login ulang.",
    );
    window.setTimeout(() => {
      window.location.href = "/admin/login";
    }, 900);
  };

  if (!mounted) {
    return <div className="h-96 animate-pulse rounded-xl2 border border-mint bg-mint/40" />;
  }

  return (
    <section className="max-w-3xl">
      <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
        Website Settings
      </h1>
      <p className="mt-1 text-sm text-charcoal-soft">
        Pengaturan dasar situs: teks hero, deskripsi brand, kontak placeholder, dan
        konfigurasi enrollment.
      </p>

      <form onSubmit={handleSave} className="mt-6 space-y-6" noValidate>
        {/* Brand */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="font-heading text-base font-bold text-charcoal">Brand</h2>
          <div className="mt-4 space-y-4">
            <Field label="Brand Name">
              <TextInput value={form.brandName} onChange={(e) => set("brandName", e.target.value)} />
            </Field>
            <Field label="Tagline (utama)">
              <TextInput value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
            </Field>
            <Field label="Supporting Tagline">
              <TextInput
                value={form.mainTagline}
                onChange={(e) => set("mainTagline", e.target.value)}
              />
            </Field>
          </div>
        </div>

        {/* Hero */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="font-heading text-base font-bold text-charcoal">Hero Section</h2>
          <div className="mt-4 space-y-4">
            <Field label="Hero Headline">
              <TextArea
                value={form.heroHeadline}
                onChange={(e) => set("heroHeadline", e.target.value)}
                className="min-h-[64px]"
              />
            </Field>
            <Field label="Hero Description">
              <TextArea
                value={form.heroDescription}
                onChange={(e) => set("heroDescription", e.target.value)}
                className="min-h-[110px]"
              />
            </Field>
          </div>
        </div>

        {/* About */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="font-heading text-base font-bold text-charcoal">About Section</h2>
          <div className="mt-4 space-y-4">
            <Field label="About Title">
              <TextInput value={form.aboutTitle} onChange={(e) => set("aboutTitle", e.target.value)} />
            </Field>
            <Field label="About Description">
              <TextArea
                value={form.aboutDescription}
                onChange={(e) => set("aboutDescription", e.target.value)}
                className="min-h-[110px]"
              />
            </Field>
          </div>
        </div>

        {/* Contact + social */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Contact & Social Placeholders
          </h2>
          <p className="mt-1 text-xs text-charcoal-soft">
            Ini placeholder — biarkan sosmed kosong untuk menampilkan &quot;coming
            soon&quot; di footer.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Contact Email">
              <TextInput value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} />
            </Field>
            <Field label="Contact Phone">
              <TextInput value={form.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} />
            </Field>
            <Field label="Address" className="sm:col-span-2">
              <TextInput value={form.contactAddress} onChange={(e) => set("contactAddress", e.target.value)} />
            </Field>
            <Field label="Instagram URL">
              <TextInput
                value={form.socialInstagram}
                onChange={(e) => set("socialInstagram", e.target.value)}
                placeholder="https://instagram.com/..."
              />
            </Field>
            <Field label="YouTube URL">
              <TextInput
                value={form.socialYoutube}
                onChange={(e) => set("socialYoutube", e.target.value)}
                placeholder="https://youtube.com/@..."
              />
            </Field>
            <Field label="TikTok URL" className="sm:col-span-2">
              <TextInput
                value={form.socialTiktok}
                onChange={(e) => set("socialTiktok", e.target.value)}
                placeholder="https://tiktok.com/@..."
              />
            </Field>
          </div>
        </div>

        {/* Enrollment config */}
        <div className="rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
          <h2 className="font-heading text-base font-bold text-charcoal">
            Course Display & Enrollment Settings
          </h2>
          <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-mint-deep bg-warm p-4">
            <input
              type="checkbox"
              checked={form.allowMultipleEnrollment}
              onChange={(e) => set("allowMultipleEnrollment", e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#438B62]"
            />
            <span className="text-sm">
              <span className="font-bold text-charcoal">
                Izinkan multiple enrollment per paket
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-charcoal-soft">
                Default: satu pendaftaran per paket (quantity terkunci di 1). Jika
                diaktifkan, siswa bisa menambah quantity hingga 5 dan mengubahnya di
                keranjang.
              </span>
            </span>
          </label>
        </div>

        <div className="flex justify-end">
          <Button type="submit" loading={saving} size="lg">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </form>

      {/* Danger zone */}
      <div className="mt-8 rounded-xl2 border border-coral/50 bg-coral/5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-base font-bold text-charcoal">
              Reset Demo Data
            </h2>
            <p className="mt-1 max-w-lg text-xs leading-relaxed text-charcoal-soft">
              Menghapus semua data (akun, keranjang, pesanan, artikel, testimoni,
              pengaturan) dari localStorage dan mengembalikan seed awal. Tindakan ini
              tidak dapat dibatalkan.
            </p>
          </div>
          <Button variant="coral" onClick={() => setConfirmReset(true)}>
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </Button>
        </div>
      </div>

      <p className="mt-6 flex items-start gap-2 rounded-xl border border-sunny/60 bg-sunny/10 px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sunny-deep" />
        Pengaturan sensitif (kredensial payment gateway, API key, dll.) tidak
        diekspos di halaman publik dan tidak tersedia di demo frontend-only ini.
      </p>

      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={handleReset}
        title="Reset semua data demo?"
        message="Semua akun, keranjang, pesanan, artikel, dan pengaturan akan dikembalikan ke kondisi awal. Kamu akan logout otomatis. Lanjutkan?"
        confirmLabel="Ya, Reset Data"
      />
    </section>
  );
}
