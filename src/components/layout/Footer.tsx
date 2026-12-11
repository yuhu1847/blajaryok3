"use client";

import { Camera, Clapperboard, GraduationCap, Mail, MapPin, Music2, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/shared/TurtleMascot";
import { BRAND, NAV_LINKS } from "@/config/brand";
import { useSettings } from "@/lib/storage/hooks";

export function Footer() {
  const settings = useSettings();

  const socials = [
    { key: "instagram", label: "Instagram", href: settings.socialInstagram, icon: Camera },
    { key: "youtube", label: "YouTube", href: settings.socialYoutube, icon: Clapperboard },
    { key: "tiktok", label: "TikTok", href: settings.socialTiktok, icon: Music2 },
  ];

  return (
    <footer className="border-t border-mint-deep bg-mint/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Logo />
            <p className="text-sm leading-relaxed text-charcoal-soft">
              {settings.tagline}
            </p>
            <p className="text-xs leading-relaxed text-charcoal-soft/80">
              {settings.aboutDescription}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socials.map(({ key, label, href, icon: Icon }) =>
                href ? (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${BRAND.name} di ${label}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary-soft bg-white px-3 py-1.5 text-xs font-semibold text-primary-deep transition hover:bg-primary hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </a>
                ) : (
                  <span
                    key={key}
                    title="Akan segera hadir — dapat diatur lewat admin dashboard"
                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-primary-soft bg-white/50 px-3 py-1.5 text-xs font-medium text-charcoal-soft/70"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label} — coming soon
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal">
              Programs
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/courses" className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline">
                  Private Class
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline">
                  Semi-Private Class
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline">
                  Regular Class
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline">
                  Pricing & Packages
                </Link>
              </li>
              <li>
                <Link href="/tips" className="text-sm text-charcoal-soft transition hover:text-primary-deep hover:underline">
                  English Tips Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal">
              Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-charcoal-soft">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {settings.contactEmail}
                  <span className="ml-1 text-[10px] text-charcoal-soft/70">(placeholder)</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {settings.contactPhone}
                  <span className="ml-1 text-[10px] text-charcoal-soft/70">(placeholder)</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{settings.contactAddress}</span>
              </li>
            </ul>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white/70 px-3 py-2 text-xs text-charcoal-soft">
              <GraduationCap className="h-4 w-4 text-primary" />
              {BRAND.supportingTagline}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-mint-deep pt-6 sm:flex-row">
          <p className="text-xs text-charcoal-soft">{BRAND.copyright}</p>
          <p className="text-xs text-charcoal-soft/70">
            Demo platform — data tersimpan di browser (localStorage), bukan server.
          </p>
        </div>
      </div>
    </footer>
  );
}
