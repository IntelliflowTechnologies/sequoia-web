"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { services } from "@/lib/data";

export default function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-hero-label", { opacity: 0, y: 14, duration: 0.7, ease: "power2.out", delay: 0.2 });
      gsap.from(".services-hero-h1 > div", { y: "110%", duration: 1.0, ease: "expo.out", stagger: 0.1, delay: 0.35 });
      gsap.from(".services-hero-body", { opacity: 0, y: 18, duration: 0.8, ease: "power2.out", delay: 0.65 });
      gsap.from(".services-hero-stats > *", { opacity: 0, y: 14, duration: 0.6, ease: "power2.out", stagger: 0.1, delay: 0.85 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden flex flex-col justify-end"
      style={{ backgroundColor: "#0d150d", minHeight: "65vh", paddingTop: "10rem", paddingBottom: "5rem" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.025 }} aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="srv-botanical" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M60 10C60 10 40 30 40 55C40 72 50 80 60 85C70 80 80 72 80 55C80 30 60 10 60 10Z" fill="none" stroke="#f5f0e6" strokeWidth="0.8" />
              <path d="M60 35C60 35 45 42 40 55M60 35C60 35 75 42 80 55" fill="none" stroke="#f5f0e6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#srv-botanical)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="services-hero-label flex items-center gap-3 mb-8">
          <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
          <span className="label-text" style={{ color: "rgba(212,175,55,0.75)", fontSize: "0.6rem", letterSpacing: "0.3em" }}>
            WHAT WE DO
          </span>
        </div>

        <h1 className="services-hero-h1 mb-8" style={{ maxWidth: "720px" }}>
          <div className="overflow-hidden">
            <div className="heading-xl" style={{ color: "#f5f0e6" }}>Complete Landscape</div>
          </div>
          <div className="overflow-hidden">
            <div className="heading-xl" style={{ color: "#f5f0e6" }}>
              Design &amp; <em style={{ color: "#d4af37", fontStyle: "italic" }}>Execution</em>
            </div>
          </div>
        </h1>

        <p
          className="services-hero-body body-base mb-12"
          style={{ color: "rgba(245,240,230,0.45)", maxWidth: "480px", lineHeight: 1.9 }}
        >
          Six specialist services. One integrated studio. Delivering outdoor environments from first concept to final handover — across Hyderabad and beyond.
        </p>

        <div className="services-hero-stats flex flex-wrap gap-8 md:gap-12" style={{ borderTop: "1px solid rgba(245,240,230,0.08)", paddingTop: "2rem" }}>
          {[
            { value: `${services.length}`, label: "Services" },
            { value: "250+", label: "Projects Delivered" },
            { value: "15+", label: "Years of Practice" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 300,
                  fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                  color: "#f5f0e6",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </span>
              <span className="label-text" style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "rgba(245,240,230,0.3)" }}>
                {s.label.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
