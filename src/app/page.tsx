import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StudioIntro from "@/components/home/StudioIntro";
import ServicesSection from "@/components/home/ServicesSection";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ProcessSection from "@/components/home/ProcessSection";
import StatsSection from "@/components/home/StatsSection";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Sequoia Landscape Solutions — Hyderabad's Landscape Design Studio",
  description:
    "Hyderabad's only landscape design studio. We create bespoke outdoor environments for private residences, corporate campuses, and hospitality properties across Hyderabad.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StudioIntro />
      <ServicesSection />
      <PortfolioPreview />
      <ProcessSection />
      <StatsSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
