"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service, PortfolioProject } from "@/types";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  service: Service;
  relatedProjects: PortfolioProject[];
}

export default function ServiceDetail({ service, relatedProjects }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sd-hero-content > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12, delay: 0.2,
      });
      gsap.from(".sd-overview > *", {
        opacity: 0, y: 24, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".sd-overview", start: "top 82%", once: true },
      });
      gsap.from(".sd-process-step", {
        opacity: 0, x: 24, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".sd-process", start: "top 80%", once: true },
      });
      gsap.from(".sd-related-card", {
        opacity: 0, y: 28, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".sd-related", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* Hero */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ minHeight: "55vh", paddingTop: "9rem", paddingBottom: "4rem" }}
      >
        <BotanicalCard heroColor={service.heroColor} accentColor={service.accentColor} patternId={`sd-${service.slug}`} />
        <div
          className="absolute inset-0 z-10"
          style={{ background: "linear-gradient(to bottom, transparent 30%, rgba(13,21,13,0.75) 100%)" }}
        />
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="sd-hero-content flex flex-col gap-5">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2" aria-label="Breadcrumb">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.title, href: null },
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

            <span className="label-text" style={{ fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(212,175,55,0.75)" }}>
              {service.category.toUpperCase()}
            </span>
            <h1 className="heading-xl" style={{ color: "#f5f0e6", maxWidth: "700px" }}>{service.title}</h1>
            <p className="body-lg" style={{ color: "rgba(245,240,230,0.55)", maxWidth: "520px", lineHeight: 1.85 }}>
              {service.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
        <div className="max-w-7xl mx-auto">
          <div className="sd-overview grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
                  <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>OVERVIEW</span>
                </div>
                <h2 className="heading-md mb-6" style={{ color: "#0d150d" }}>What&apos;s Included</h2>
              </div>
              <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
                {service.description}
              </p>
            </div>

            <div>
              <h3 className="heading-sm mb-6" style={{ color: "#0d150d" }}>Service Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 py-3" style={{ borderBottom: "1px solid rgba(13,21,13,0.07)" }}>
                    <span className="block w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: "#4d6e44" }} />
                    <span className="body-sm" style={{ color: "rgba(13,21,13,0.6)", lineHeight: 1.7 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding" style={{ backgroundColor: "#f0ebe0" }}>
        <div className="max-w-7xl mx-auto sd-process">
          <div className="flex items-center gap-3 mb-5">
            <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
            <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>OUR APPROACH</span>
          </div>
          <h2 className="heading-md mb-12" style={{ color: "#0d150d" }}>How We Approach {service.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5" style={{ backgroundColor: "rgba(13,21,13,0.07)" }}>
            {service.processSteps.map((step, i) => (
              <div key={i} className="sd-process-step flex gap-6 p-8 md:p-10" style={{ backgroundColor: "#f0ebe0" }}>
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontWeight: 300,
                    fontSize: "2.5rem",
                    color: "rgba(13,21,13,0.07)",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="heading-sm" style={{ color: "#0d150d", fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)" }}>{step.title}</h3>
                  <p className="body-sm" style={{ color: "rgba(13,21,13,0.5)", lineHeight: 1.85 }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
          <div className="max-w-7xl mx-auto sd-related">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
                  <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>RELATED WORK</span>
                </div>
                <h2 className="heading-md" style={{ color: "#0d150d" }}>Projects in This Category</h2>
              </div>
              <Link href="/portfolio" className="label-text hidden md:flex items-center gap-2 transition-colors group" style={{ fontSize: "0.62rem", letterSpacing: "0.18em", color: "rgba(13,21,13,0.4)" }}>
                VIEW ALL
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                  <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5" style={{ backgroundColor: "rgba(13,21,13,0.08)" }}>
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  aria-label={`View project: ${project.title}`}
                  className="sd-related-card relative overflow-hidden group block"
                  style={{ aspectRatio: "4/3" }}
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                    <BotanicalCard heroColor={project.heroColor} accentColor={project.accentColor} patternId={`sd-rel-${project.slug}`} />
                  </div>
                  <div className="absolute inset-0 gradient-overlay-bottom" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <span className="label-text mb-2" style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "rgba(212,175,55,0.7)" }}>
                      {project.category?.toUpperCase()} · {project.year}
                    </span>
                    <h3 className="heading-sm" style={{ color: "#f5f0e6", fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)" }}>{project.title}</h3>
                    <p className="label-text mt-1" style={{ fontSize: "0.55rem", letterSpacing: "0.14em", color: "rgba(245,240,230,0.35)" }}>{project.location}</p>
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
