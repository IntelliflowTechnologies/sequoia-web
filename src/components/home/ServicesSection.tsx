"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ss-header", {
        opacity: 0, x: -30, duration: 1.0, ease: "expo.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
      gsap.from(".ss-row", {
        opacity: 0, y: 20, duration: 0.7, ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".ss-list", start: "top 75%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #060e06 0%, #0d150d 50%, #1a2e1a 100%)",
        paddingTop: "clamp(5rem,9vw,9rem)",
        paddingBottom: "clamp(5rem,9vw,9rem)",
      }}
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden" aria-hidden="true">
        <span style={{
          fontFamily: "var(--font-cormorant)", fontWeight: 300,
          fontSize: "clamp(14rem, 30vw, 28rem)",
          color: "rgba(245,240,230,0.02)", lineHeight: 0.85,
          letterSpacing: "-0.04em", userSelect: "none",
          marginRight: "-0.05em",
        }}>
          03
        </span>
      </div>

      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.35,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top header row */}
        <div className="ss-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.3em", color: "rgba(212,175,55,0.5)" }}>03</span>
              <span className="block h-px w-8" style={{ backgroundColor: "rgba(212,175,55,0.4)" }} />
              <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.28em", color: "rgba(245,240,230,0.3)" }}>WHAT WE DO</span>
            </div>
            <h2 style={{
              fontFamily: "var(--font-cormorant)", fontWeight: 300,
              fontSize: "clamp(2.8rem, 5vw, 5.5rem)",
              lineHeight: 0.95, letterSpacing: "-0.02em", color: "#f5f0e6",
            }}>
              Our Landscape<br />
              <em style={{ color: "#d4af37" }}>Services</em>
            </h2>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="body-sm" style={{ color: "rgba(245,240,230,0.3)", maxWidth: "28ch", lineHeight: 1.85, textAlign: "right" }}>
              End-to-end design and execution — residential, commercial, and hospitality.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 group transition-colors duration-300"
              style={{ fontFamily: "var(--font-dm-sans)", fontSize: "0.63rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(212,175,55,0.7)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#d4af37"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(212,175,55,0.7)"; }}
            >
              ALL SERVICES
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Accordion list */}
        <div className="ss-list" style={{ borderTop: "1px solid rgba(245,240,230,0.07)" }}>
          {services.map((service, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={service.slug}
                className="ss-row"
                style={{ borderBottom: "1px solid rgba(245,240,230,0.07)" }}
              >
                <button
                  className="w-full text-left py-6 lg:py-7 flex items-center gap-6 lg:gap-10 transition-all duration-300 group"
                  onClick={() => setActiveIndex(isActive ? -1 : i)}
                  aria-expanded={isActive}
                >
                  {/* Number */}
                  <span style={{
                    fontFamily: "var(--font-cormorant)", fontWeight: 300,
                    fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
                    color: isActive ? "#d4af37" : "rgba(245,240,230,0.2)",
                    lineHeight: 1, minWidth: "2.5rem",
                    transition: "color 0.35s ease",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Active gold line */}
                  <span
                    className="block h-px flex-shrink-0 transition-all duration-500"
                    style={{
                      width: isActive ? "2rem" : "0.75rem",
                      backgroundColor: isActive ? "#d4af37" : "rgba(245,240,230,0.15)",
                    }}
                  />

                  {/* Title */}
                  <span style={{
                    fontFamily: "var(--font-cormorant)", fontWeight: 300,
                    fontSize: "clamp(1.5rem, 2.8vw, 2.8rem)",
                    lineHeight: 1, letterSpacing: "-0.01em",
                    color: isActive ? "#f5f0e6" : "rgba(245,240,230,0.45)",
                    transition: "color 0.35s ease",
                    flex: 1,
                  }}>
                    {service.title}
                  </span>

                  {/* Category tag — hidden on mobile */}
                  <span className="hidden lg:block label-text flex-shrink-0" style={{
                    fontSize: "0.52rem", letterSpacing: "0.24em",
                    color: isActive ? "rgba(212,175,55,0.7)" : "rgba(245,240,230,0.18)",
                    transition: "color 0.35s ease",
                  }}>
                    {service.category.toUpperCase()}
                  </span>

                  {/* Plus / minus indicator */}
                  <span style={{
                    width: "20px", height: "20px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                    color: isActive ? "#d4af37" : "rgba(245,240,230,0.2)",
                    transition: "color 0.35s ease, transform 0.35s ease",
                    transform: isActive ? "rotate(45deg)" : "rotate(0deg)",
                    fontSize: "1.2rem", fontWeight: 200,
                  }}>
                    +
                  </span>
                </button>

                {/* Expanded panel */}
                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: isActive ? "300px" : "0px",
                    transition: "max-height 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 lg:pb-10 pl-0 lg:pl-24">
                    <div className="lg:col-span-2">
                      <p className="body-base" style={{
                        color: "rgba(245,240,230,0.45)",
                        lineHeight: 1.9, maxWidth: "52ch",
                        fontSize: "clamp(0.9rem, 1vw, 1rem)",
                      }}>
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-end">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-3 group/link transition-colors duration-300"
                        style={{
                          fontFamily: "var(--font-dm-sans)", fontSize: "0.62rem",
                          letterSpacing: "0.22em", textTransform: "uppercase",
                          color: "#d4af37",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f5f0e6"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#d4af37"; }}
                      >
                        EXPLORE SERVICE
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group/link-hover:translate-x-1 transition-transform duration-200">
                          <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
