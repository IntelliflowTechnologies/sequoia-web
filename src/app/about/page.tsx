import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import StudioStory from "@/components/about/StudioStory";
import FounderSection from "@/components/about/FounderSection";
import ValuesSection from "@/components/about/ValuesSection";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sequoia Landscape Solutions — Hyderabad's landscape design studio. Founded on the belief that outdoor space is architecture, not decoration.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StudioStory />
      <FounderSection />
      <ValuesSection />
      <CTASection />
    </>
  );
}
