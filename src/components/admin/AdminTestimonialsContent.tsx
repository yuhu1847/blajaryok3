"use client";

import { Eye, EyeOff, MessageSquareQuote, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge, Button, ConfirmDialog, Field, Modal, Select, TextArea, TextInput } from "@/components/shared/ui";
import { genId } from "@/lib/auth/auth-service";
import { formatDate } from "@/lib/format";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import { writeData, StorageKeys } from "@/lib/storage/db";
import type { Testimonial } from "@/types";

const EMPTY_FORM = {
  id: "",
  name: "",
  content: "",
  rating: 5,
  status: "published" as "published" | "hidden",
};

export function AdminTestimonialsContent() {
  const mounted = useMounted();
  const testimonials = useDbCollection<Testimonial>("testimonials", []);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [saving, setSaving] = useState(false);
  const isEditing = form.id !== "";

  const sorted = useMemo(
    () => [...testimonials].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [testimonials],
  );

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (t: Testimonial) => {
    setForm({ id: t.id, name: t.name, content: t.content, rating: t.rating, status: t.status });
    setErrors({});
    setModalOpen(true);
  };

  const saveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Nama/label wajib diisi.";
    if (!form.content.trim()) errs.content = "Isi testimoni wajib diisi.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    window.setTimeout(() => {
      const now = new Date().toISOString();
      const payload = {
        name: form.name.trim(),
        content: form.content.trim(),
        rating: Math.max(1, Math.min(5, Number(form.rating))),
        status: form.status,
      };
      if (isEditing) {
        writeData(
          StorageKeys.testimonials,
          testimonials.map((t) =>
            t.id === form.id ? { ...t, ...payload, isDemoContent: true, updatedAt: now } : t,
          ),
        );
      } else {
        const newT: Testimonial = {
          id: genId("tst"),
          ...payload,
          isDemoContent: true,
          createdAt: now,
          updatedAt: now,
        };
        writeData(StorageKeys.testimonials, [...testimonials, newT]);
      }
      setSaving(false);
      setModalOpen(false);
    }, 300);
  };

  const togglePublish = (t: Testimonial) => {
    writeData(
      StorageKeys.testimonials,
      testimonials.map((x) =>
        x.id === t.id
          ? {
              ...x,
              status: x.status === "published" ? ("hidden" as const) : ("published" as const),
              updatedAt: new Date().toISOString(),
            }
          : x,
      ),
    );
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    writeData(
      StorageKeys.testimonials,
      testimonials.filter((t) => t.id !== deleteTarget.id),
    );
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Testimonial Management
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">
            Semua testimoni ditandai <Badge tone="sunny">demo content</Badge> — bukan
            ulasan pelanggan terverifikasi, dan ditampilkan demikian di halaman publik.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Testimonial
        </Button>
      </div>

      <div className="mt-5 space-y-3">
        {!mounted ? (
          [0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
          ))
        ) : sorted.length === 0 ? (
          <div className="rounded-xl2 border border-dashed border-mint-deep bg-white px-6 py-14 text-center">
            <MessageSquareQuote className="mx-auto h-10 w-10 text-charcoal-soft/40" />
            <p className="mt-3 text-sm font-semibold text-charcoal">Belum ada testimoni</p>
          </div>
        ) : (
          sorted.map((t) => (
            <article
              key={t.id}
              className="flex flex-col gap-3 rounded-xl2 border border-mint-deep bg-white p-5 shadow-card sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-charcoal">{t.name}</p>
                  <span className="text-xs text-sunny-deep" aria-label={`Rating ${t.rating} dari 5`}>
                    {"★".repeat(t.rating)}
                    <span className="text-mint-deep">{"★".repeat(5 - t.rating)}</span>
                  </span>
                  <Badge tone={t.status === "published" ? "primary" : "charcoal"}>{t.status}</Badge>
                  {t.isDemoContent && <Badge tone="sunny">demo content</Badge>}
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal-soft">
                  {t.content}
                </p>
                <p className="mt-1 text-[11px] text-charcoal-soft/60">
                  Dibuat {formatDate(t.createdAt)}
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => togglePublish(t)}
                  title={t.status === "published" ? "Sembunyikan" : "Publikasikan"}
                >
                  {t.status === "published" ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => openEdit(t)}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-coral-deep hover:bg-coral/10"
                  onClick={() => setDeleteTarget(t)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </article>
          ))
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditing ? "Edit Testimonial" : "Add Testimonial"}
        size="md"
      >
        <form onSubmit={saveTestimonial} className="space-y-4" noValidate>
          <Field
            label="Nama / Label"
            required
            error={errors.name}
            hint="Gunakan awalan 'Demo —' agar jelas ini konten demonstrasi."
          >
            <TextInput
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Demo — Sari W., University Student"
            />
          </Field>
          <Field label="Isi Testimoni" required error={errors.content}>
            <TextArea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Tulis isi testimoni..."
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Rating" required>
              <Select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} bintang
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Status" required>
              <Select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as "published" | "hidden" })
                }
              >
                <option value="published">Published (tampil di publik)</option>
                <option value="hidden">Hidden (disembunyikan)</option>
              </Select>
            </Field>
          </div>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" loading={saving}>
              {isEditing ? "Simpan Perubahan" : "Tambah Testimoni"}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Hapus testimoni ini?"
        message={deleteTarget ? `Testimoni dari "${deleteTarget.name}" akan dihapus permanen.` : ""}
        confirmLabel="Ya, Hapus"
      />
    </section>
  );
}
