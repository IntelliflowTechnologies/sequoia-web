"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/data";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".srv-card", {
        opacity: 0, y: 36, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".srv-grid", start: "top 78%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto">
        <div
          className="srv-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: "1px", backgroundColor: "rgba(13,21,13,0.08)" }}
        >
          {services.map((service, index) => (
            <div
              key={service.slug}
              className="srv-card flex flex-col"
              style={{ backgroundColor: "#faf7f2" }}
            >
              {/* Color/image band */}
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <BotanicalCard heroColor={service.heroColor} accentColor={service.accentColor} patternId={`sg-${service.slug}`} />
                <div
                  className="absolute inset-0 z-10"
                  style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,21,13,0.5) 100%)" }}
                />
                <div className="absolute bottom-5 left-6 z-20">
                  <span
                    className="label-text px-2.5 py-1"
                    style={{ fontSize: "0.55rem", letterSpacing: "0.2em", backgroundColor: "rgba(13,21,13,0.4)", color: "rgba(245,240,230,0.6)" }}
                  >
                    {service.category.toUpperCase()}
                  </span>
                </div>
                <span
                  className="absolute top-5 right-6 z-20"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontWeight: 300,
                    fontSize: "3.5rem",
                    color: "rgba(245,240,230,0.08)",
                    lineHeight: 1,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-8">
                <h2 className="heading-sm mb-2" style={{ color: "#0d150d" }}>{service.title}</h2>
                <p className="body-sm mb-1" style={{ color: "rgba(13,21,13,0.4)", fontSize: "0.78rem" }}>{service.subtitle}</p>
                <p className="body-sm flex-1 mt-4" style={{ color: "rgba(13,21,13,0.5)", lineHeight: 1.85 }}>
                  {service.description.slice(0, 200)}…
                </p>

                {/* Features preview */}
                <ul className="mt-6 space-y-2">
                  {service.features.slice(0, 3).map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="block w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: "#4d6e44" }} />
                      <span className="body-sm" style={{ fontSize: "0.82rem", color: "rgba(13,21,13,0.48)", lineHeight: 1.7 }}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="mt-8 pt-5" style={{ borderTop: "1px solid rgba(13,21,13,0.08)" }}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="label-text flex items-center gap-2 transition-all duration-300 group hover:gap-3"
                    style={{ fontSize: "0.62rem", letterSpacing: "0.2em", color: "#4d6e44" }}
                  >
                    EXPLORE THIS SERVICE
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
