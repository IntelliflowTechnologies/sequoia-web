"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProjects } from "@/lib/data";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Residential", "Corporate", "Hospitality", "Real Estate", "Farmhouse"];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = active === "All"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pg-filter", {
        opacity: 0, y: 16, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: ".pg-filter", start: "top 85%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".pg-card");
    gsap.fromTo(cards,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08 }
    );
  }, [active]);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto">

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="pg-filter flex flex-wrap gap-1 mb-12"
          style={{ borderBottom: "1px solid rgba(13,21,13,0.08)", paddingBottom: "1.5rem" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className="label-text px-4 py-2 transition-all duration-200 relative"
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                color: active === cat ? "#0d150d" : "rgba(13,21,13,0.35)",
              }}
            >
              {cat.toUpperCase()}
              {active === cat && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: "#d4af37" }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: "1px", backgroundColor: "rgba(13,21,13,0.08)" }}
        >
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              aria-label={`View project: ${project.title}`}
              className="pg-card relative overflow-hidden group block"
              style={{ aspectRatio: "4/3" }}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                <BotanicalCard heroColor={project.heroColor} accentColor={project.accentColor} patternId={`pg-${project.slug}`} />
              </div>
              <div className="absolute inset-0 gradient-overlay-bottom" />

              {/* Tags */}
              <div className="absolute top-5 left-5 flex gap-2">
                {project.tags.slice(0, 1).map((tag) => (
                  <span
                    key={tag}
                    className="label-text px-2.5 py-1"
                    style={{
                      fontSize: "0.52rem",
                      letterSpacing: "0.18em",
                      backgroundColor: "rgba(13,21,13,0.4)",
                      color: "rgba(245,240,230,0.6)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow on hover */}
              <div className="absolute top-5 right-5 w-8 h-8 border border-[rgba(245,240,230,0.2)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="rgba(245,240,230,0.8)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span
                  className="label-text mb-2"
                  style={{ fontSize: "0.56rem", letterSpacing: "0.18em", color: "rgba(212,175,55,0.7)" }}
                >
                  {project.category?.toUpperCase()} · {project.year}
                </span>
                <h3
                  className="heading-sm mb-1"
                  style={{ color: "#f5f0e6", fontSize: "clamp(1.1rem, 1.9vw, 1.45rem)" }}
                >
                  {project.title}
                </h3>
                <p
                  className="label-text"
                  style={{ fontSize: "0.55rem", letterSpacing: "0.14em", color: "rgba(245,240,230,0.35)" }}
                >
                  {project.location}
                </p>
                {project.area && (
                  <p
                    className="label-text mt-0.5"
                    style={{ fontSize: "0.52rem", letterSpacing: "0.12em", color: "rgba(245,240,230,0.22)" }}
                  >
                    {project.area}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="body-base" style={{ color: "rgba(13,21,13,0.35)" }}>No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
