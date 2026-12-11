import type { Metadata, Viewport } from "next";

import { AppProviders } from "@/contexts/AppProviders";
import { BRAND } from "@/config/brand";

import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s — ${BRAND.name}`,
  },
  description:
    "Platform belajar bahasa Inggris yang affordable, friendly, flexible, dan effective. Pilih kelas Private, Semi-Private, atau Regular sesuai kebutuhanmu.",
  keywords: [
    "kursus bahasa Inggris",
    "English course",
    "belajar English",
    "private class",
    "semi-private class",
    "regular class",
    "BLAJAR.YOK",
  ],
  applicationName: BRAND.name,
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Belajar bahasa Inggris jadi lebih mudah, fleksibel, dan menyenangkan. Mulai perjalananmu bersama maskot kura-kura BLAJAR.YOK!",
    locale: "id_ID",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Platform belajar bahasa Inggris yang affordable, friendly, flexible, dan effective.",
  },
};

export const viewport: Viewport = {
  themeColor: "#438B62",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Ccircle cx='120' cy='120' r='110' fill='%23E8F3E9'/%3E%3Ccircle cx='120' cy='128' r='52' fill='%23438B62'/%3E%3Ccircle cx='120' cy='112' r='36' fill='%237CC69B'/%3E%3Cpath d='M94 86 Q120 72 146 86 L146 76 Q120 62 94 76 Z' fill='%2326352C'/%3E%3Cpath d='M120 46 L172 64 L120 82 L68 64 Z' fill='%2326352C'/%3E%3C/svg%3E"
        />
      </head>
      <body className="min-h-screen bg-warm font-body text-charcoal">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
