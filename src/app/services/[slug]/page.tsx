import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, portfolioProjects } from "@/lib/data";
import CTASection from "@/components/shared/CTASection";
import ServiceDetail from "@/components/services/ServiceDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = portfolioProjects.filter((p) =>
    p.services.includes(slug)
  ).slice(0, 3);

  return (
    <>
      <ServiceDetail service={service} relatedProjects={related} />
      <CTASection />
    </>
  );
}
