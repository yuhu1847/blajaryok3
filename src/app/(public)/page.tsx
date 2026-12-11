import type { Metadata } from "next";

import { ProgramsSection, PricingSection } from "@/components/public/CourseSections";
import { Hero } from "@/components/public/Hero";
import { FaqSection, TestimonialsSection, TipsPreviewSection } from "@/components/public/Social";
import {
  AboutSection,
  BenefitsSection,
  ProcessSection,
  WhyChooseUsSection,
} from "@/components/public/Sections";

export const metadata: Metadata = {
  title: "Belajar English, Grow with Confidence!",
  description:
    "BLAJAR.YOK — platform belajar bahasa Inggris yang affordable, friendly, flexible, dan effective. Pilih kelas Private, Semi-Private, atau Regular dan mulai bangun kepercayaan dirimu.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyChooseUsSection />
      <ProgramsSection />
      <PricingSection />
      <BenefitsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <TipsPreviewSection />
    </>
  );
}
