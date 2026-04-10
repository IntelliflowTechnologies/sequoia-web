"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { testimonials } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonials-header > *", {
        opacity: 0, y: 24, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".testimonials-header", start: "top 82%", once: true },
      });
      gsap.from(".testimonials-body", {
        opacity: 0, y: 32, duration: 1.0, ease: "power2.out",
        scrollTrigger: { trigger: ".testimonials-body", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const changeTestimonial = (index: number) => {
    if (!quoteRef.current) return;
    gsap.to(quoteRef.current, {
      opacity: 0, y: -10, duration: 0.3, ease: "power2.in",
      onComplete: () => {
        setActive(index);
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
      },
    });
  };

  const current = testimonials[active];
  const total = testimonials.length;

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="testimonials-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
              <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                CLIENT VOICES
              </span>
            </div>
            <h2 className="heading-lg" style={{ color: "#0d150d" }}>
              What our clients
              <br />
              <em style={{ color: "#4d6e44", fontStyle: "italic" }}>say about us</em>
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => changeTestimonial((active - 1 + total) % total)}
              className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
              style={{ borderColor: "rgba(13,21,13,0.15)", color: "rgba(13,21,13,0.4)" }}
              aria-label="Previous testimonial"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M14 8H2M2 8L7 3M2 8L7 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span
              className="label-text"
              style={{ fontSize: "0.6rem", letterSpacing: "0.18em", color: "rgba(13,21,13,0.3)" }}
            >
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              onClick={() => changeTestimonial((active + 1) % total)}
              className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
              style={{ borderColor: "rgba(13,21,13,0.15)", color: "rgba(13,21,13,0.4)" }}
              aria-label="Next testimonial"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="testimonials-body grid grid-cols-1 lg:grid-cols-5 gap-0.5" style={{ backgroundColor: "rgba(13,21,13,0.06)" }}>

          {/* Main quote — col-span-3 */}
          <div
            ref={quoteRef}
            aria-live="polite"
            aria-atomic="true"
            aria-label={`Testimonial ${active + 1} of ${total}`}
            className="lg:col-span-3 bg-[#faf7f2] p-10 md:p-14 flex flex-col"
          >
            {/* Quote mark */}
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 300,
                fontSize: "clamp(3rem, 5vw, 5rem)",
                color: "#d4af37",
                opacity: 0.28,
                lineHeight: 0.8,
                marginBottom: "1.5rem",
                userSelect: "none",
              }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote
              className="flex-1"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 300,
                fontSize: "clamp(1.15rem, 2.2vw, 1.65rem)",
                color: "#0d150d",
                lineHeight: 1.65,
              }}
            >
              {current.content}
            </blockquote>

            {/* Attribution */}
            <div
              className="mt-10 pt-8 flex items-center justify-between gap-4 flex-wrap"
              style={{ borderTop: "1px solid rgba(13,21,13,0.08)" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 flex items-center justify-center border flex-shrink-0"
                  style={{ borderColor: "rgba(77,110,68,0.3)", backgroundColor: "rgba(77,110,68,0.06)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 400,
                      fontSize: "1.1rem",
                      color: "#4d6e44",
                    }}
                  >
                    {current.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 400,
                      fontSize: "1rem",
                      color: "#0d150d",
                      lineHeight: 1.1,
                    }}
                  >
                    {current.name}
                  </p>
                  <p
                    className="label-text mt-0.5"
                    style={{ fontSize: "0.58rem", letterSpacing: "0.16em", color: "rgba(13,21,13,0.35)" }}
                  >
                    {current.role}{current.company ? `, ${current.company}` : ""}
                  </p>
                </div>
              </div>
              {current.project && (
                <span
                  className="label-text hidden md:block"
                  style={{ fontSize: "0.56rem", letterSpacing: "0.14em", color: "rgba(212,175,55,0.5)" }}
                >
                  {current.project}
                </span>
              )}
            </div>
          </div>

          {/* Selector — col-span-2 */}
          <div className="lg:col-span-2 flex flex-col" style={{ gap: "1px", backgroundColor: "rgba(13,21,13,0.06)" }}>
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => changeTestimonial(i)}
                className="text-left p-6 flex flex-col gap-2 transition-all duration-300"
                style={{
                  backgroundColor: i === active ? "#e8e3d9" : "#faf7f2",
                }}
              >
                <p
                  className="body-sm"
                  style={{
                    color: i === active ? "rgba(13,21,13,0.75)" : "rgba(13,21,13,0.38)",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    lineHeight: 1.65,
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "0.95rem",
                    transition: "color 0.3s ease",
                  }}
                >
                  &ldquo;{t.excerpt}&rdquo;
                </p>
                <span
                  className="label-text"
                  style={{
                    fontSize: "0.56rem",
                    letterSpacing: "0.14em",
                    color: i === active ? "#d4af37" : "rgba(13,21,13,0.22)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {t.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
