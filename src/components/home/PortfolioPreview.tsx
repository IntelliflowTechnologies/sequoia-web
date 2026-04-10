"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProjects } from "@/lib/data";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({
  project,
  patternId,
  className = "",
  style = {},
  titleSize = "clamp(1.2rem, 2vw, 1.6rem)",
}: {
  project: (typeof portfolioProjects)[0];
  patternId: string;
  className?: string;
  style?: React.CSSProperties;
  titleSize?: string;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      aria-label={`View project: ${project.title}`}
      className={`pp-card relative overflow-hidden group block ${className}`}
      style={style}
    >
      {/* Background visual */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
        <BotanicalCard heroColor={project.heroColor} accentColor={project.accentColor} patternId={patternId} />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(6,14,6,0.88) 0%, rgba(6,14,6,0.2) 50%, transparent 100%)" }} />

      {/* Hover overlay tint */}
      <div className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100" style={{ background: "rgba(6,14,6,0.15)" }} />

      {/* Corner accent */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-1 group-hover:translate-y-0" aria-hidden="true">
        <div className="w-6 h-px" style={{ backgroundColor: "rgba(212,175,55,0.6)" }} />
        <div className="w-px h-6" style={{ backgroundColor: "rgba(212,175,55,0.6)", marginLeft: "auto", marginTop: "-1px" }} />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
        <span className="label-text block mb-2" style={{ fontSize: "0.52rem", letterSpacing: "0.22em", color: "rgba(212,175,55,0.75)" }}>
          {project.category?.toUpperCase()} · {project.year}
        </span>
        <h3 style={{
          fontFamily: "var(--font-cormorant)", fontWeight: 300,
          fontSize: titleSize, lineHeight: 1.1,
          color: "#f5f0e6", letterSpacing: "-0.01em",
        }}>
          {project.title}
        </h3>
        <div className="flex items-center justify-between mt-2">
          <p className="label-text" style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "rgba(245,240,230,0.35)" }}>
            {project.location}
          </p>
          <span className="label-text opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5" style={{ fontSize: "0.5rem", letterSpacing: "0.18em", color: "#d4af37" }}>
            VIEW
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function PortfolioPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = portfolioProjects.slice(0, 5);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(".pp-header-left", {
        opacity: 0, y: 28, duration: 1.0, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
      gsap.from(".pp-header-right", {
        opacity: 0, y: 16, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      // Cards: clip-path reveal — each card wipes up from the bottom
      gsap.from(".pp-card", {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".pp-grid", start: "top 78%", once: true },
      });

      // Marquee scroll
      const marquee = document.querySelector(".pp-marquee-inner") as HTMLElement;
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: "#f0ebe0", paddingTop: "clamp(5rem,9vw,9rem)", paddingBottom: "0" }}
    >
      {/* Background watermark */}
      <div className="absolute top-0 left-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <span style={{
          fontFamily: "var(--font-cormorant)", fontWeight: 300,
          fontSize: "clamp(12rem, 26vw, 24rem)",
          color: "rgba(13,21,13,0.03)", lineHeight: 0.85,
          letterSpacing: "-0.04em", display: "block", userSelect: "none",
          marginLeft: "-0.03em",
        }}>
          04
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="pp-header-left">
            <div className="flex items-center gap-4 mb-6">
              <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.3em", color: "rgba(77,110,68,0.7)" }}>04</span>
              <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
              <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.28em", color: "#4d6e44" }}>SELECTED WORK</span>
            </div>
            <h2 style={{
              fontFamily: "var(--font-cormorant)", fontWeight: 300,
              fontSize: "clamp(2.8rem, 5.5vw, 6rem)",
              lineHeight: 0.93, letterSpacing: "-0.025em", color: "#0d150d",
            }}>
              Projects That<br />
              <em style={{ color: "#4d6e44" }}>Define Us</em>
            </h2>
          </div>

          <div className="pp-header-right flex flex-col items-start md:items-end gap-4">
            <p className="body-sm" style={{ color: "rgba(13,21,13,0.42)", maxWidth: "28ch", lineHeight: 1.85 }}>
              Eight completed landscapes — each a singular collaboration between vision, site, and craft.
            </p>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 group transition-colors duration-300"
              style={{ fontFamily: "var(--font-dm-sans)", fontSize: "0.63rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#0d150d" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#4d6e44"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#0d150d"; }}
            >
              VIEW ALL PROJECTS
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* ── EDITORIAL GRID ── */}
        <div className="pp-grid">
          {/* Row 1: 1 dominant left (3/5) + 2 stacked right (2/5) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0.5 mb-0.5">
            {/* Dominant card */}
            <ProjectCard
              project={featured[0]}
              patternId="pp-0"
              className="lg:col-span-3"
              style={{ aspectRatio: "4/3" }}
              titleSize="clamp(1.5rem, 2.5vw, 2.2rem)"
            />
            {/* 2 stacked */}
            <div className="lg:col-span-2 flex flex-col gap-0.5">
              <ProjectCard
                project={featured[1]}
                patternId="pp-1"
                style={{ aspectRatio: "16/10" }}
              />
              <ProjectCard
                project={featured[2]}
                patternId="pp-2"
                style={{ aspectRatio: "16/10" }}
              />
            </div>
          </div>

          {/* Row 2: 2 wide cards side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5">
            <ProjectCard project={featured[3]} patternId="pp-3" style={{ aspectRatio: "16/9" }} />
            <ProjectCard project={featured[4]} patternId="pp-4" style={{ aspectRatio: "16/9" }} />
          </div>
        </div>
      </div>

      {/* ── PROJECT NAMES MARQUEE STRIP ── */}
      <div
        className="relative mt-12 overflow-hidden py-5"
        style={{ borderTop: "1px solid rgba(13,21,13,0.1)", borderBottom: "1px solid rgba(13,21,13,0.1)" }}
        aria-hidden="true"
      >
        <div className="pp-marquee-inner flex items-center gap-0 whitespace-nowrap" style={{ width: "200%" }}>
          {[...portfolioProjects, ...portfolioProjects].map((p, i) => (
            <span key={i} className="flex items-center">
              <span style={{
                fontFamily: "var(--font-cormorant)", fontWeight: 300, fontStyle: "italic",
                fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)", color: "rgba(13,21,13,0.35)",
                paddingLeft: "2.5rem", paddingRight: "2.5rem", whiteSpace: "nowrap",
              }}>
                {p.title}
              </span>
              <span style={{ color: "rgba(77,110,68,0.5)", fontSize: "0.5rem" }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
