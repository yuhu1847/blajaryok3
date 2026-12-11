"use client";

import { CalendarCheck, Check, ShoppingCart, UserRound, Users, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useAddToCart } from "@/lib/cart/use-add-to-cart";
import { capacityLabel, formatIDR } from "@/lib/format";
import type { Course, CourseType } from "@/types";
import { Badge, Button, Modal, buttonClasses } from "@/components/shared/ui";

const TYPE_META: Record<
  CourseType,
  { icon: typeof UserRound; gradient: string; label: string }
> = {
  private: {
    icon: UserRound,
    gradient: "from-mint to-[#d9ecdd]",
    label: "Private",
  },
  "semi-private": {
    icon: Users,
    gradient: "from-[#e4f0e6] to-[#d3e9d8]",
    label: "Semi-Private",
  },
  regular: {
    icon: UsersRound,
    gradient: "from-[#eaf3ec] to-[#cfe6d6]",
    label: "Regular",
  },
};

/* ── Course card ───────────────────────────────────────────── */

export function CourseCard({
  course,
  compact = false,
}: {
  course: Course;
  compact?: boolean;
}) {
  const meta = TYPE_META[course.type];
  const Icon = meta.icon;
  const addToCart = useAddToCart();
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
        <div
          className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${meta.gradient}`}
        >
          <Icon
            className="h-14 w-14 text-primary/70 transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.6}
          />
          <div className="absolute left-3 top-3">
            <Badge tone="primary">{meta.label}</Badge>
          </div>
          <div className="absolute right-3 top-3 flex flex-col items-end gap-1">
            <Badge tone="outline">{capacityLabel(course.type, course.maxStudents)}</Badge>
            <Badge tone="sunny">{course.meetings} meetings</Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-heading text-base font-bold leading-snug text-charcoal">
            {course.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal-soft">
            {course.description}
          </p>

          {!compact && (
            <ul className="mt-3 space-y-1">
              {course.benefits.slice(0, 3).map((b) => (
                <li key={b} className="flex items-start gap-1.5 text-xs text-charcoal-soft">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  {b}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 border-t border-dashed border-mint-deep pt-4">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-heading text-xl font-bold text-primary-deep">
                {formatIDR(course.price)}
              </span>
              <span className="text-xs text-charcoal-soft">/ {course.meetings} meetings</span>
            </div>
            {course.type === "semi-private" && (
              <p className="mt-0.5 text-[11px] font-medium text-coral-deep">
                Harga per siswa
              </p>
            )}

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDetailsOpen(true)}
                aria-label={`View details ${course.name}`}
              >
                View Details
              </Button>
              <Button
                size="sm"
                onClick={() => addToCart(course.id, course.name)}
                aria-label={`Add to cart ${course.name}`}
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </article>

      <CourseDetailsModal
        course={course}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </>
  );
}

/* ── Course details modal ──────────────────────────────────── */

export function CourseDetailsModal({
  course,
  open,
  onClose,
}: {
  course: Course | null;
  open: boolean;
  onClose: () => void;
}) {
  const addToCart = useAddToCart();
  if (!course) return null;
  const meta = TYPE_META[course.type];
  const Icon = meta.icon;

  return (
    <Modal open={open} onClose={onClose} title={course.name} size="md">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl2 bg-gradient-to-br ${meta.gradient}`}
        >
          <Icon className="h-10 w-10 text-primary/70" strokeWidth={1.6} />
        </div>
        <div className="min-w-0 flex-1">
          <Badge tone="primary">{meta.label} Class</Badge>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
            {course.description}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-mint px-2 py-3">
          <UsersRound className="mx-auto h-4 w-4 text-primary-deep" />
          <p className="mt-1 text-xs font-semibold text-charcoal">
            {capacityLabel(course.type, course.maxStudents)}
          </p>
          <p className="text-[10px] text-charcoal-soft">Kapasitas</p>
        </div>
        <div className="rounded-xl bg-mint px-2 py-3">
          <CalendarCheck className="mx-auto h-4 w-4 text-primary-deep" />
          <p className="mt-1 text-xs font-semibold text-charcoal">{course.meetings}x</p>
          <p className="text-[10px] text-charcoal-soft">Pertemuan</p>
        </div>
        <div className="rounded-xl bg-mint px-2 py-3">
          <p className="font-heading text-sm font-bold text-primary-deep">
            {formatIDR(course.price)}
          </p>
          <p className="text-[10px] text-charcoal-soft">
            {course.type === "semi-private" ? "Harga / siswa" : "Harga paket"}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="text-sm font-bold text-charcoal">Keunggulan paket</h4>
        <ul className="mt-2 space-y-1.5">
          {course.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-charcoal-soft">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Link href="/courses" className={buttonClasses("ghost", "md")} onClick={onClose}>
          Lihat paket lainnya
        </Link>
        <Button
          onClick={() => {
            addToCart(course.id, course.name);
            onClose();
          }}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </div>
    </Modal>
  );
}

/* ── Browse + search + filter + sort ───────────────────────── */

export function CourseBrowser({
  courses,
  loading,
  emptyTitle = "Belum ada paket yang cocok",
  emptyDescription = "Coba ubah kata kunci pencarian atau filter jenis kelas.",
}: {
  courses: Course[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  return (
    <div className="mt-6">
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-xl2 border border-mint bg-mint/40"
            />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="rounded-xl2 border border-dashed border-mint-deep bg-white px-6 py-14 text-center">
          <p className="font-heading text-base font-bold text-charcoal">{emptyTitle}</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-charcoal-soft">
            {emptyDescription}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
