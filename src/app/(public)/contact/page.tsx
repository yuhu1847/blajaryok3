import type { Metadata } from "next";

import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi BLAJAR.YOK. Informasi kontak adalah placeholder demo — bukan data kontak asli.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactContent />;
}
