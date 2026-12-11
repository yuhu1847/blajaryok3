"use client";

import { BookOpen, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge, Button, ConfirmDialog, Field, Modal, Select, TextArea, TextInput } from "@/components/shared/ui";
import { COURSE_TYPE_LABELS } from "@/config/brand";
import { genId } from "@/lib/auth/auth-service";
import { formatIDR } from "@/lib/format";
import { validateCourseForm } from "@/lib/validation";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import { writeData, StorageKeys } from "@/lib/storage/db";
import type { Course, CourseType } from "@/types";

const EMPTY_FORM = {
  id: "",
  name: "",
  description: "",
  type: "regular" as CourseType,
  maxStudents: 7,
  meetings: 10,
  price: 300000,
  benefitsText: "",
  active: true,
};

export function AdminCoursesContent() {
  const mounted = useMounted();
  const courses = useDbCollection<Course>("courses", []);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);
  const [saving, setSaving] = useState(false);

  const isEditing = form.id !== "";

  const sorted = useMemo(
    () =>
      [...courses].sort(
        (a, b) =>
          ["private", "semi-private", "regular"].indexOf(a.type) -
            ["private", "semi-private", "regular"].indexOf(b.type) ||
          a.meetings - b.meetings,
      ),
    [courses],
  );

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (course: Course) => {
    setForm({
      id: course.id,
      name: course.name,
      description: course.description,
      type: course.type,
      maxStudents: course.maxStudents,
      meetings: course.meetings,
      price: course.price,
      benefitsText: course.benefits.join("\n"),
      active: course.status === "active",
    });
    setErrors({});
    setModalOpen(true);
  };

  const saveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      description: form.description,
      maxStudents: Number(form.maxStudents),
      meetings: Number(form.meetings),
      price: Number(form.price),
      benefits: form.benefitsText
        .split("\n")
        .map((b) => b.trim())
        .filter(Boolean),
    };
    const fieldErrors = validateCourseForm({ ...payload, benefits: payload.benefits });
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSaving(true);
    window.setTimeout(() => {
      const now = new Date().toISOString();
      if (isEditing) {
        const next = courses.map((c) =>
          c.id === form.id ? { ...c, ...payload, status: form.active ? ("active" as const) : ("inactive" as const), updatedAt: now } : c,
        );
        writeData(StorageKeys.courses, next);
      } else {
        const newCourse: Course = {
          id: genId("crs"),
          ...payload,
          type: form.type,
          status: form.active ? "active" : "inactive",
          createdAt: now,
          updatedAt: now,
        };
        writeData(StorageKeys.courses, [...courses, newCourse]);
      }
      setSaving(false);
      setModalOpen(false);
    }, 300);
  };

  const toggleStatus = (course: Course) => {
    const next = courses.map((c) =>
      c.id === course.id
        ? {
            ...c,
            status: c.status === "active" ? ("inactive" as const) : ("active" as const),
            updatedAt: new Date().toISOString(),
          }
        : c,
    );
    writeData(StorageKeys.courses, next);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    writeData(
      StorageKeys.courses,
      courses.filter((c) => c.id !== deleteTarget.id),
    );
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Course Management
          </h1>
          <p className="mt-1 text-sm text-charcoal-soft">
            Tambah, ubah, atau hapus paket kelas. Perubahan langsung tampil di katalog
            publik dan dashboard siswa.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Course
        </Button>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-mint-deep bg-mint text-xs uppercase tracking-wide text-primary-deep">
                <th className="px-4 py-3 font-bold">Package</th>
                <th className="px-4 py-3 font-bold">Type</th>
                <th className="px-4 py-3 font-bold">Meetings</th>
                <th className="px-4 py-3 font-bold">Max Students</th>
                <th className="px-4 py-3 font-bold">Price</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!mounted ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-charcoal-soft">
                    Memuat data paket...
                  </td>
                </tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-charcoal-soft">
                    Belum ada paket. Klik <span className="font-semibold">Add Course</span> untuk
                    membuat paket pertama.
                  </td>
                </tr>
              ) : (
                sorted.map((course) => (
                  <tr key={course.id} className="border-b border-mint transition last:border-0 hover:bg-warm">
                    <td className="max-w-56 px-4 py-3">
                      <p className="truncate font-semibold text-charcoal">{course.name}</p>
                      <p className="truncate text-xs text-charcoal-soft">ID: {course.id}</p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone="mint">{COURSE_TYPE_LABELS[course.type]}</Badge>
                    </td>
                    <td className="px-4 py-3 text-charcoal-soft">{course.meetings}x</td>
                    <td className="px-4 py-3 text-charcoal-soft">{course.maxStudents}</td>
                    <td className="px-4 py-3 font-semibold text-primary-deep">
                      {formatIDR(course.price)}
                      {course.type === "semi-private" && (
                        <span className="block text-[10px] font-medium text-coral-deep">per student</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleStatus(course)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                          course.status === "active"
                            ? "bg-primary/15 text-primary-deep hover:bg-primary/25"
                            : "bg-charcoal/10 text-charcoal-soft hover:bg-charcoal/20"
                        }`}
                        title="Klik untuk mengubah status"
                      >
                        {course.status}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(course)} aria-label={`Edit ${course.name}`}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-coral-deep hover:bg-coral/10"
                          onClick={() => setDeleteTarget(course)}
                          aria-label={`Delete ${course.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / edit modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isEditing ? "Edit Course Package" : "Add Course Package"}
        size="md"
      >
        <form onSubmit={saveCourse} className="space-y-4" noValidate>
          <Field label="Course Name" required error={errors.name}>
            <TextInput
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Private Class — 10 Meetings"
            />
          </Field>

          <Field label="Description" required error={errors.description}>
            <TextArea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Deskripsi singkat paket..."
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Course Type" required>
              <Select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as CourseType })}
              >
                <option value="private">Private Class</option>
                <option value="semi-private">Semi-Private Class</option>
                <option value="regular">Regular Class</option>
              </Select>
            </Field>
            <Field label="Active Status">
              <label className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-mint-deep px-3.5 text-sm">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="h-4 w-4 accent-[#438B62]"
                />
                {form.active ? "Active (tampil di katalog)" : "Inactive (disembunyikan)"}
              </label>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Max Students" required error={errors.maxStudents}>
              <TextInput
                type="number"
                min={1}
                max={30}
                value={form.maxStudents}
                onChange={(e) => setForm({ ...form, maxStudents: Number(e.target.value) })}
              />
            </Field>
            <Field label="Meetings" required error={errors.meetings}>
              <TextInput
                type="number"
                min={1}
                max={100}
                value={form.meetings}
                onChange={(e) => setForm({ ...form, meetings: Number(e.target.value) })}
              />
            </Field>
            <Field label="Price (IDR)" required error={errors.price}>
              <TextInput
                type="number"
                min={0}
                step={50000}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              />
            </Field>
          </div>

          <Field
            label="Course Benefits"
            hint="Satu benefit per baris. Ditampilkan di kartu paket dan detail."
          >
            <TextArea
              value={form.benefitsText}
              onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
              placeholder={"1 student per class\nPersonalized learning plan\n..."}
              className="min-h-[110px]"
            />
          </Field>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" loading={saving}>
              <BookOpen className="h-4 w-4" />
              {isEditing ? "Simpan Perubahan" : "Tambah Paket"}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Hapus paket ini?"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" akan dihapus permanen dari katalog. Pesanan lama yang memuat paket ini tetap tersimpan (snapshot). Lanjutkan?`
            : ""
        }
        confirmLabel="Ya, Hapus Paket"
      />
    </section>
  );
}
