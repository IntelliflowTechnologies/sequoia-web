"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quoteLines = [
  "We don't build",
  "gardens. We compose",
  "the environments where",
  "your life unfolds.",
];

export default function StudioIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section number + label
      gsap.from(".si-marker", {
        opacity: 0, x: -20, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      // Quote lines — each slides up from behind overflow-hidden parent
      gsap.from(lineRefs.current, {
        yPercent: 105,
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".si-quote", start: "top 78%", once: true },
      });

      // Right column content
      gsap.from(".si-right", {
        opacity: 0, x: 30, duration: 1.0, ease: "expo.out",
        scrollTrigger: { trigger: ".si-right", start: "top 78%", once: true },
      });

      // Decorative rule line draw
      gsap.from(".si-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".si-rule", start: "top 85%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: "#faf7f2", paddingTop: "clamp(5rem,9vw,9rem)", paddingBottom: "clamp(5rem,9vw,9rem)" }}
    >
      {/* Large background number — depth layer */}
      <div
        className="absolute top-0 right-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span style={{
          fontFamily: "var(--font-cormorant)",
          fontWeight: 300,
          fontSize: "clamp(12rem, 28vw, 26rem)",
          color: "rgba(13,21,13,0.03)",
          lineHeight: 0.8,
          letterSpacing: "-0.04em",
          display: "block",
          userSelect: "none",
        }}>
          02
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top: section marker */}
        <div className="si-marker flex items-center gap-4 mb-12 lg:mb-16">
          <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.3em", color: "rgba(13,21,13,0.3)" }}>02</span>
          <span className="block h-px flex-1" style={{ maxWidth: "2.5rem", backgroundColor: "#4d6e44" }} />
          <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.28em", color: "#4d6e44" }}>OUR PHILOSOPHY</span>
        </div>

        {/* Two-column editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-end">

          {/* LEFT — oversized italic quote */}
          <div className="si-quote">
            <blockquote>
              {quoteLines.map((line, i) => (
                <div key={i} className="overflow-hidden leading-none" style={{ marginBottom: "0.06em" }}>
                  <div
                    ref={(el) => { if (el) lineRefs.current[i] = el; }}
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 300,
                      fontStyle: "italic",
                      fontSize: "clamp(2.4rem, 4.5vw, 5.2rem)",
                      lineHeight: 1.08,
                      color: i === quoteLines.length - 1 ? "#4d6e44" : "#0d150d",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {line}
                  </div>
                </div>
              ))}
            </blockquote>

            {/* Rule beneath quote */}
            <div
              className="si-rule mt-10"
              style={{ height: "1px", backgroundColor: "rgba(13,21,13,0.1)", maxWidth: "100%" }}
            />
          </div>

          {/* RIGHT — body copy + CTA + botanical decorative */}
          <div className="si-right flex flex-col gap-8">
            <p className="body-base" style={{ color: "rgba(13,21,13,0.52)", lineHeight: 1.95, maxWidth: "44ch" }}>
              Founded in Hyderabad with a singular belief: that outdoor space is not
              decoration — it is architecture. Every project begins with deep listening,
              and ends with a landscape that feels entirely inevitable.
            </p>

            <p className="body-base" style={{ color: "rgba(13,21,13,0.38)", lineHeight: 1.95, maxWidth: "42ch", fontSize: "0.93rem" }}>
              From the courtyard of a private villa to the grounds of a five-star
              resort, we bring the same level of obsession: material knowledge,
              ecological sensitivity, and an uncompromising eye.
            </p>

            <div className="flex items-center gap-6 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 group transition-all duration-300"
                style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 400, fontSize: "0.66rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#4d6e44" }}
              >
                MEET THE STUDIO
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                  <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="#4d6e44" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <span className="block w-px h-4" style={{ backgroundColor: "rgba(13,21,13,0.15)" }} />
              <span className="label-text" style={{ fontSize: "0.55rem", letterSpacing: "0.22em", color: "rgba(13,21,13,0.28)" }}>
                EST. 2010 · HYDERABAD
              </span>
            </div>

            {/* Botanical decorative SVG */}
            <div className="pt-4" aria-hidden="true">
              <svg width="120" height="60" viewBox="0 0 120 60" fill="none" opacity="0.18">
                <path d="M10 50 C10 50 30 20 60 15 C90 10 110 30 110 50" stroke="#4d6e44" strokeWidth="0.8" strokeLinecap="round" fill="none" />
                <path d="M60 15 C60 15 55 5 60 2 C65 5 60 15 60 15Z" stroke="#4d6e44" strokeWidth="0.7" strokeLinecap="round" fill="none" />
                <path d="M35 28 C35 28 42 20 60 15" stroke="#4d6e44" strokeWidth="0.5" strokeLinecap="round" strokeDasharray="2 3" />
                <path d="M85 22 C85 22 78 18 60 15" stroke="#4d6e44" strokeWidth="0.5" strokeLinecap="round" strokeDasharray="2 3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
