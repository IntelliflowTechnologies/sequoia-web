import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Complete landscape design and execution services — residential, corporate, hospitality, real estate, farmhouse, and maintenance across Hyderabad.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <CTASection />
    </>
  );
}
