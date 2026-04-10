import type { Metadata } from "next";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import CTASection from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Sequoia Landscape Solutions' portfolio of residential, corporate, hospitality, farmhouse, and real estate landscape projects across Hyderabad.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGrid />
      <CTASection />
    </>
  );
}
