"use client";

import { CalendarDays, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { TurtleMascot } from "@/components/shared/TurtleMascot";
import { Badge, EmptyState, Spinner, buttonClasses } from "@/components/shared/ui";
import { formatDate } from "@/lib/format";
import { useDbCollection, useMounted } from "@/lib/storage/hooks";
import type { Article } from "@/types";

function ArticleThumb({ article, className = "" }: { article: Article; className?: string }) {
  if (article.imageUrl) {
    return (
      <img
        src={article.imageUrl}
        alt={article.title}
        loading="lazy"
        className={`w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`flex w-full items-center justify-center bg-gradient-to-br from-mint to-[#d8ebdd] ${className}`}>
      <TurtleMascot size={96} />
    </div>
  );
}

/* ── List view ─────────────────────────────────────────────── */

function TipsList() {
  const mounted = useMounted();
  const articles = useDbCollection<Article>("articles", []);
  const published = useMemo(
    () =>
      [...articles]
        .filter((a) => a.status === "published")
        .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate)),
    [articles],
  );

  if (!mounted) return <Spinner label="Memuat artikel..." />;

  if (published.length === 0) {
    return (
      <EmptyState
        title="Belum ada artikel yang dipublikasikan"
        description="Admin dapat menambahkan artikel lewat dashboard — nanti tampil di sini."
        action={
          <Link href="/" className={buttonClasses("outline", "md")}>
            Kembali ke Home
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {published.map((article) => (
        <article
          key={article.id}
          className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
        >
          <div className="overflow-hidden">
            <ArticleThumb article={article} className="h-44" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="flex items-center gap-1.5 text-xs text-charcoal-soft">
              <CalendarDays className="h-3.5 w-3.5 text-primary" />
              {formatDate(article.publicationDate)}
            </p>
            <h2 className="mt-2 font-heading text-base font-bold leading-snug text-charcoal">
              {article.title}
            </h2>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal-soft">
              {article.description}
            </p>
            <Link
              href={`/tips?id=${article.id}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary-deep transition group-hover:gap-2.5"
            >
              Read More
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ── Reader view (?id=) ────────────────────────────────────── */

function ArticleReader({ id }: { id: string }) {
  const mounted = useMounted();
  const articles = useDbCollection<Article>("articles", []);
  const article = useMemo(
    () => articles.find((a) => a.id === id && a.status === "published") ?? null,
    [articles, id],
  );

  if (!mounted) return <Spinner label="Memuat artikel..." />;

  if (!article) {
    return (
      <EmptyState
        title="Artikel tidak ditemukan"
        description="Artikel mungkin sudah dihapus atau belum dipublikasikan."
        action={
          <Link href="/tips" className={buttonClasses("outline", "md")}>
            Lihat semua artikel
          </Link>
        }
      />
    );
  }

  const paragraphs = article.content.split(/\n{2,}/).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/tips"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-deep hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke English Tips
      </Link>

      <div className="overflow-hidden rounded-xl2 border border-mint-deep bg-white shadow-card">
        <ArticleThumb article={article} className="h-56 sm:h-72" />
        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-1.5 text-xs text-charcoal-soft">
            <CalendarDays className="h-3.5 w-3.5 text-primary" />
            {formatDate(article.publicationDate)}
            <Badge tone="mint" className="ml-2">
              English Tips
            </Badge>
          </p>
          <h1 className="mt-3 font-heading text-2xl font-bold leading-snug text-charcoal sm:text-3xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-primary-deep/90">
            {article.description}
          </p>
          <div className="mt-6 space-y-4 border-t border-mint pt-6">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line text-sm leading-7 text-charcoal-soft sm:text-base">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl2 border border-mint-deep bg-mint/50 p-6 text-center">
        <TurtleMascot size={100} mood="happy" className="mx-auto" />
        <p className="mt-2 font-heading text-base font-bold text-charcoal">
          Mau latihan langsung dengan tutor?
        </p>
        <p className="mx-auto mt-1 max-w-md text-sm text-charcoal-soft">
          Pilih paket kelas yang cocok dan mulai perjalanan bahasa Inggrismu bersama
          BLAJAR.YOK.
        </p>
        <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/courses" className={buttonClasses("primary", "md")}>
            Lihat Paket Kelas
          </Link>
          <Link href="/register" className={buttonClasses("outline", "md")}>
            Daftar Akun Gratis
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TipsClientPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <section className="bg-warm py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {!id && (
          <div className="mb-10 text-center">
            <span className="inline-flex items-center rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-primary-deep">
              English Tips
            </span>
            <h1 className="mt-3 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
              Bacaan Ringan, Manfaat Nyata
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-soft sm:text-base">
              Artikel pendek tentang speaking, grammar, vocabulary, dan kebiasaan
              belajar — ditulis tim BLAJAR.YOK.
            </p>
          </div>
        )}
        {id ? <ArticleReader id={id} /> : <TipsList />}
      </div>
    </section>
  );
}
