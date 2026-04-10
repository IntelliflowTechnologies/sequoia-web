import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Begin your landscape project with Sequoia Landscape Solutions. Contact us for a free consultation — Hyderabad's premier landscape design studio.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactContent />
    </>
  );
}
