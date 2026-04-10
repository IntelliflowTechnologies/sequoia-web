"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-content > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12,
        scrollTrigger: { trigger: ".cta-content", start: "top 82%", once: true },
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          background: "linear-gradient(150deg, #080f08 0%, #1a2e1a 55%, #2d4429 100%)",
        }}
      />

      {/* Botanical pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }} aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-botanical" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M60 10C60 10 40 30 40 55C40 72 50 80 60 85C70 80 80 72 80 55C80 30 60 10 60 10Z" fill="none" stroke="#f5f0e6" strokeWidth="0.8" />
              <path d="M60 35C60 35 45 42 40 55M60 35C60 35 75 42 80 55" fill="none" stroke="#f5f0e6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-botanical)" />
        </svg>
      </div>

      {/* Gold glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)",
          top: "50%",
          left: "65%",
          transform: "translate(-50%, -50%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[600px] h-[600px] rounded-full border opacity-[0.03]" style={{ borderColor: "#f5f0e6" }} />
        <div className="absolute w-[400px] h-[400px] rounded-full border opacity-[0.04]" style={{ borderColor: "#f5f0e6" }} />
      </div>

      {/* Content */}
      <div className="cta-content relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Label flanked by lines */}
        <div className="flex items-center gap-4">
          <span className="block h-px w-10" style={{ backgroundColor: "rgba(212,175,55,0.4)" }} />
          <span className="label-text" style={{ fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(212,175,55,0.65)" }}>
            BEGIN YOUR JOURNEY
          </span>
          <span className="block h-px w-10" style={{ backgroundColor: "rgba(212,175,55,0.4)" }} />
        </div>

        <h2
          className="heading-lg"
          style={{ color: "#f5f0e6", textAlign: "center" }}
        >
          Let&apos;s craft your
          <br />
          <em style={{ color: "#d4af37", fontStyle: "italic" }}>dream landscape</em>
        </h2>

        <p
          className="body-base"
          style={{
            color: "rgba(245,240,230,0.42)",
            maxWidth: "420px",
            lineHeight: 1.9,
            textAlign: "center",
          }}
        >
          From the first conversation to the final stone, we walk every step with you.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <Link
            href="/contact"
            className="label-text px-10 py-4 transition-all duration-300"
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.22em",
              backgroundColor: "#d4af37",
              color: "#0d150d",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "#b8963e";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "#d4af37";
            }}
          >
            BEGIN YOUR PROJECT
          </Link>
          <a
            href={`tel:${siteConfig.phoneFormatted}`}
            className="label-text px-10 py-4 border transition-all duration-300"
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.22em",
              color: "rgba(245,240,230,0.6)",
              borderColor: "rgba(245,240,230,0.18)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,240,230,0.4)";
              (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.9)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,240,230,0.18)";
              (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.6)";
            }}
          >
            {siteConfig.phone}
          </a>
        </div>

        {/* Trust strip */}
        <div
          className="flex flex-wrap items-center justify-center gap-6 mt-6 pt-8 w-full"
          style={{ borderTop: "1px solid rgba(245,240,230,0.07)" }}
        >
          {["15+ Years", "250+ Projects", "Hyderabad & Beyond"].map((item, i) => (
            <span
              key={i}
              className="label-text"
              style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "rgba(245,240,230,0.22)" }}
            >
              · {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
