"use client";

import { Save } from "lucide-react";
import { useState } from "react";

import { Badge, Button, Field, TextInput } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { formatDate } from "@/lib/format";
import { validateProfile } from "@/lib/validation";

export default function StudentProfilePage() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    phoneNumber: user?.phoneNumber ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const set = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateProfile(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSaving(true);
    window.setTimeout(() => {
      const res = updateProfile({
        fullName: form.fullName,
        email: form.email,
        phoneNumber: form.phoneNumber,
      });
      setSaving(false);
      if (res.ok) {
        toast.success("Profil tersimpan", "Perubahan data akunmu berhasil disimpan.");
      } else {
        toast.error("Gagal menyimpan", res.error);
      }
    }, 350);
  };

  return (
    <section className="max-w-2xl">
      <h1 className="font-heading text-2xl font-bold text-charcoal">My Profile</h1>
      <p className="mt-1 text-sm text-charcoal-soft">
        Lihat dan perbarui data akunmu. Perubahan akan tervalidasi sebelum disimpan.
      </p>

      <div className="mt-6 rounded-xl2 border border-mint-deep bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mint pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
              {user?.fullName.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-bold text-charcoal">{user?.fullName}</p>
              <p className="text-xs text-charcoal-soft">Student since {formatDate(user?.createdAt ?? "")}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge tone="mint">Student</Badge>
            <Badge tone="primary">Active</Badge>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4" noValidate>
          <Field label="Full Name" htmlFor="pf-name" required error={errors.fullName}>
            <TextInput
              id="pf-name"
              value={form.fullName}
              onChange={set("fullName")}
              autoComplete="name"
              aria-invalid={!!errors.fullName}
            />
          </Field>

          <Field label="Email Address" htmlFor="pf-email" required error={errors.email}>
            <TextInput
              id="pf-email"
              type="email"
              value={form.email}
              onChange={set("email")}
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
          </Field>

          <Field
            label="Phone Number"
            htmlFor="pf-phone"
            error={errors.phoneNumber}
            hint="Opsional."
          >
            <TextInput
              id="pf-phone"
              type="tel"
              value={form.phoneNumber}
              onChange={set("phoneNumber")}
              autoComplete="tel"
              aria-invalid={!!errors.phoneNumber}
            />
          </Field>

          <div className="flex justify-end">
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </form>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-charcoal-soft">
        Demo: data profil tersimpan di localStorage browser ini. Pada platform
        produksi, data tersimpan di database dengan autentikasi server-side.
      </p>
    </section>
  );
}
