"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioProject } from "@/types";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  project: PortfolioProject;
  relatedProjects: PortfolioProject[];
}

export default function ProjectDetail({ project, relatedProjects }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pd-hero-content > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12, delay: 0.2,
      });
      gsap.from(".pd-body > *", {
        opacity: 0, y: 24, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".pd-body", start: "top 82%", once: true },
      });
      gsap.from(".pd-related-card", {
        opacity: 0, y: 28, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".pd-related", start: "top 82%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* Hero */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ minHeight: "70vh", paddingTop: "9rem", paddingBottom: "4rem" }}
      >
        <BotanicalCard heroColor={project.heroColor} accentColor={project.accentColor} patternId={`pd-${project.slug}`} />
        <div
          className="absolute inset-0 z-10"
          style={{ background: "linear-gradient(to bottom, transparent 20%, rgba(13,21,13,0.82) 100%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="pd-hero-content flex flex-col gap-5">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2" aria-label="Breadcrumb">
              {[
                { label: "Home", href: "/" },
                { label: "Portfolio", href: "/portfolio" },
                { label: project.title, href: null },
              ].map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span style={{ color: "rgba(245,240,230,0.2)", fontSize: "0.7rem" }}>/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="label-text transition-colors duration-200" style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "rgba(245,240,230,0.4)" }}>
                      {crumb.label.toUpperCase()}
                    </Link>
                  ) : (
                    <span className="label-text" style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "rgba(245,240,230,0.65)" }}>
                      {crumb.label.toUpperCase()}
                    </span>
                  )}
                </span>
              ))}
            </nav>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="label-text px-2.5 py-1" style={{ fontSize: "0.54rem", letterSpacing: "0.18em", backgroundColor: "rgba(13,21,13,0.4)", color: "rgba(245,240,230,0.55)" }}>
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="heading-xl" style={{ color: "#f5f0e6", maxWidth: "700px" }}>{project.title}</h1>

            {/* Meta row */}
            <div className="flex flex-wrap gap-8 mt-2">
              {[
                { label: "Category", value: project.category },
                { label: "Location", value: project.location },
                { label: "Year", value: project.year },
                ...(project.area ? [{ label: "Area", value: project.area }] : []),
              ].map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <span className="label-text" style={{ fontSize: "0.55rem", letterSpacing: "0.2em", color: "rgba(212,175,55,0.55)" }}>{m.label.toUpperCase()}</span>
                  <span className="body-sm" style={{ color: "rgba(245,240,230,0.7)", fontSize: "0.9rem" }}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
        <div className="max-w-7xl mx-auto">
          <div className="pd-body grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-20">

            {/* Main content */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
                  <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>OVERVIEW</span>
                </div>
                <p className="body-base" style={{ color: "rgba(13,21,13,0.6)", lineHeight: 1.9 }}>{project.description}</p>
              </div>

              <div>
                <h2 className="heading-sm mb-4" style={{ color: "#0d150d" }}>The Challenge</h2>
                <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>{project.challenge}</p>
              </div>

              <div>
                <h2 className="heading-sm mb-4" style={{ color: "#0d150d" }}>Our Approach</h2>
                <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>{project.approach}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-8">
              <div className="p-8" style={{ backgroundColor: "#f0ebe0" }}>
                <h3 className="heading-sm mb-6" style={{ color: "#0d150d", fontSize: "1.1rem" }}>Project Details</h3>
                <dl className="space-y-4">
                  {[
                    { term: "Category", def: project.category },
                    { term: "Location", def: project.location },
                    { term: "Year Completed", def: project.year },
                    ...(project.area ? [{ term: "Site Area", def: project.area }] : []),
                  ].map((item) => (
                    <div key={item.term} className="flex flex-col gap-1 pb-4" style={{ borderBottom: "1px solid rgba(13,21,13,0.07)" }}>
                      <dt className="label-text" style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "rgba(13,21,13,0.35)" }}>{item.term.toUpperCase()}</dt>
                      <dd className="body-sm" style={{ color: "rgba(13,21,13,0.65)" }}>{item.def}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-8" style={{ backgroundColor: "#f0ebe0" }}>
                <h3 className="heading-sm mb-5" style={{ color: "#0d150d", fontSize: "1.1rem" }}>Services Used</h3>
                <ul className="space-y-3">
                  {project.services.map((s) => (
                    <li key={s}>
                      <Link
                        href={`/services/${s}`}
                        className="body-sm group flex items-center gap-2 transition-colors duration-200"
                        style={{ color: "rgba(13,21,13,0.5)" }}
                      >
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "#4d6e44" }} />
                        <span className="group-hover:text-[#4d6e44] transition-colors duration-200 capitalize">{s.replace(/-/g, " ")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="label-text px-8 py-4 text-center transition-all duration-300"
                style={{ fontSize: "0.65rem", letterSpacing: "0.22em", backgroundColor: "#1a2e1a", color: "#f5f0e6" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#2a4429"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#1a2e1a"; }}
              >
                START A SIMILAR PROJECT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="section-padding" style={{ backgroundColor: "#f0ebe0" }}>
          <div className="max-w-7xl mx-auto pd-related">
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
              <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>MORE WORK</span>
            </div>
            <h2 className="heading-md mb-12" style={{ color: "#0d150d" }}>Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5" style={{ backgroundColor: "rgba(13,21,13,0.07)" }}>
              {relatedProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  aria-label={`View project: ${p.title}`}
                  className="pd-related-card relative overflow-hidden group block"
                  style={{ aspectRatio: "4/3" }}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                    <BotanicalCard heroColor={p.heroColor} accentColor={p.accentColor} patternId={`pd-rel-${p.slug}`} />
                  </div>
                  <div className="absolute inset-0 gradient-overlay-bottom" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <span className="label-text mb-2" style={{ fontSize: "0.56rem", letterSpacing: "0.18em", color: "rgba(212,175,55,0.7)" }}>
                      {p.category?.toUpperCase()} · {p.year}
                    </span>
                    <h3 className="heading-sm" style={{ color: "#f5f0e6", fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)" }}>{p.title}</h3>
                    <p className="label-text mt-1" style={{ fontSize: "0.55rem", letterSpacing: "0.14em", color: "rgba(245,240,230,0.35)" }}>{p.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
