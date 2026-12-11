"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { CourseBrowser } from "@/components/shared/CourseCard";
import { useMounted } from "@/lib/storage/hooks";
import { useDbCollection } from "@/lib/storage/hooks";
import type { Course, CourseType } from "@/types";
import { Select } from "@/components/shared/ui";

const TYPE_FILTERS: { value: CourseType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "private", label: "Private" },
  { value: "semi-private", label: "Semi-Private" },
  { value: "regular", label: "Regular" },
];

/**
 * Shared course catalog with search, class-type filter, and price sorting.
 * Used by the public /courses page and the student "Browse Courses" page.
 * Only active packages are shown.
 */
export function CourseExplorer() {
  const mounted = useMounted();
  const allCourses = useDbCollection<Course>("courses", []);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<CourseType | "all">("all");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    let list = allCourses.filter((c) => c.status === "active");
    if (type !== "all") list = list.filter((c) => c.type === type);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Featured order: by type, then meetings.
        list = [...list].sort(
          (a, b) =>
            ["private", "semi-private", "regular"].indexOf(a.type) -
              ["private", "semi-private", "regular"].indexOf(b.type) ||
            a.meetings - b.meetings,
        );
    }
    return list;
  }, [allCourses, query, type, sort]);

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari paket kelas..."
            aria-label="Cari paket kelas"
            className="w-full rounded-full border border-mint-deep bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-charcoal-soft/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter jenis kelas"
          >
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setType(f.value)}
                aria-pressed={type === f.value}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  type === f.value
                    ? "bg-primary text-white shadow-sm"
                    : "border border-mint-deep bg-white text-charcoal-soft hover:border-primary-soft hover:text-primary-deep"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Urutkan paket"
            className="rounded-full sm:w-48"
          >
            <option value="featured">Featured order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </Select>
        </div>
      </div>

      <CourseBrowser
        courses={visible}
        loading={!mounted}
        emptyTitle={query || type !== "all" ? "Belum ada paket yang cocok" : "Belum ada paket kelas"}
        emptyDescription={
          query || type !== "all"
            ? "Coba ubah kata kunci pencarian atau filter jenis kelas."
            : "Paket kelas akan muncul di sini setelah ditambahkan admin."
        }
      />
    </div>
  );
}
