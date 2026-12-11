"use client";

import { Eye, EyeOff, Newspaper, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge, Button, ConfirmDialog, Field, Modal, Select, TextArea, TextInput } from "@/components/shared/ui";
import { formatDate } from "@/lib/format";
import { genId } from "@/lib/auth/auth-service";
import { validateArticleForm } from "@/lib/validation";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import { writeData, StorageKeys } from "@/lib/storage/db";
import type { Article } from "@/types";

const EMPTY_FORM = {
  id: "",
  title: "",
  description: "",
  content: "",
  imageUrl: "",
  publicationDate: new Date().toISOString().slice(0, 10),
  status: "published" as "published" | "draft",
};

export function AdminArticlesContent() {
  const mounted = useMounted();
  const articles = useDbCollection<Article>("articles", []);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [saving, setSaving] = useState(false);
  const isEditing = form.id !== "";

  const sorted = useMemo(
    () => [...articles].sort((a, b) => b.publicationDate.localeCompare(a.publicationDate)),
    [articles],
  );

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, publicationDate: new Date().toISOString().slice(0, 10) });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (article: Article) => {
    setForm({
      id: article.id,
      title: article.title,
      description: article.description,
      content: article.content,
      imageUrl: article.imageUrl ?? "",
      publicationDate: article.publicationDate.slice(0, 10),
      status: article.status,
    });
    setErrors({});
    setModalOpen(true);
  };

  const saveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateArticleForm(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSaving(true);
    window.setTimeout(() => {
      const now = new Date().toISOString();
      const publicationDate = new Date(form.publicationDate).toISOString();
      if (isEditing) {
        const next = articles.map((a) =>
          a.id === form.id
            ? {
                ...a,
                title: form.title,
                description: form.description,
                content: form.content,
                imageUrl: form.imageUrl.trim() || undefined,
                publicationDate,
                status: form.status,
                updatedAt: now,
              }
            : a,
        );
        writeData(StorageKeys.articles, next);
      } else {
        const newArticle: Article = {
          id: genId("art"),
          title: form.title,
          description: form.description,
          content: form.content,
          imageUrl: form.imageUrl.trim() || undefined,
          publicationDate,
          status: form.status,
          createdAt: now,
          updatedAt: now,
        };
        writeData(StorageKeys.articles, [...articles, newArticle]);
      }
      setSaving(false);
      setModalOpen(false);
    }, 300);
  };

  const togglePublish = (article: Article) => {
    const next = articles.map((a) =>
      a.id === article.id
        ? {
            ...a,
            status: a.status === "published" ? ("draft" as const) : ("published" as const),
            updatedAt: new Date().toISOString(),
          }
        : a,
    );
    writeData(StorageKeys.articles, next);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    writeData(
      StorageKeys.articles,
      articles.filter((a) => a.id !== deleteTarget.id),
    );
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Microblog Management
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">
            Kelola artikel English Tips yang tampil di halaman publik.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          New Article
        </Button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {!mounted ? (
          [0, 1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-xl2 border border-mint bg-mint/40" />
          ))
        ) : sorted.length === 0 ? (
          <div className="col-span-full rounded-xl2 border border-dashed border-mint-deep bg-white px-6 py-14 text-center">
            <Newspaper className="mx-auto h-10 w-10 text-charcoal-soft/40" />
            <p className="mt-3 text-sm font-semibold text-charcoal">Belum ada artikel</p>
            <p className="mt-1 text-sm text-charcoal-soft">
              Buat artikel pertama untuk mengisi bagian English Tips.
            </p>
          </div>
        ) : (
          sorted.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-xl2 border border-mint-deep bg-white p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="line-clamp-2 font-heading text-sm font-bold text-charcoal">
                    {article.title}
                  </h2>
                  <p className="mt-1 text-xs text-charcoal-soft">
                    {formatDate(article.publicationDate)}
                  </p>
                </div>
                <Badge tone={article.status === "published" ? "primary" : "charcoal"}>
                  {article.status}
                </Badge>
              </div>
              <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-charcoal-soft">
                {article.description}
              </p>
              {article.imageUrl && (
                <p className="mt-2 truncate text-[10px] text-charcoal-soft/60">
                  img: {article.imageUrl}
                </p>
              )}
              <div className="mt-3 flex justify-end gap-1.5 border-t border-mint pt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => togglePublish(article)}
                  title={article.status === "published" ? "Unpublish" : "Publish"}
                >
                  {article.status === "published" ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => openEdit(article)}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-coral-deep hover:bg-coral/10"
                  onClick={() => setDeleteTarget(article)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Form modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditing ? "Edit Article" : "New Article"}
        size="lg"
      >
        <form onSubmit={saveArticle} className="space-y-4" noValidate>
          <Field label="Title" required error={errors.title}>
            <TextInput
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Judul artikel..."
            />
          </Field>
          <Field label="Description" required error={errors.description} hint="Tampil di kartu artikel (1–2 kalimat).">
            <TextArea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Deskripsi singkat..."
              className="min-h-[72px]"
            />
          </Field>
          <Field label="Content" required error={errors.content} hint="Pisahkan paragraf dengan satu baris kosong.">
            <TextArea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Isi artikel..."
              className="min-h-[220px]"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Image URL"
              hint="Opsional. Tanpa URL, thumbnail maskot digunakan."
            >
              <TextInput
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://example.com/gambar.jpg"
              />
            </Field>
            <Field label="Publication Date" required>
              <TextInput
                type="date"
                value={form.publicationDate}
                onChange={(e) => setForm({ ...form, publicationDate: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Status" required>
            <Select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as "published" | "draft" })}
            >
              <option value="published">Published (tampil di publik)</option>
              <option value="draft">Draft (disembunyikan)</option>
            </Select>
          </Field>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" loading={saving}>
              {isEditing ? "Simpan Perubahan" : "Publikasikan Artikel"}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Hapus artikel ini?"
        message={deleteTarget ? `"${deleteTarget.title}" akan dihapus permanen.` : ""}
        confirmLabel="Ya, Hapus"
      />
    </section>
  );
}
