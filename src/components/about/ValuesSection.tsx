"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { values } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function ValuesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".values-header > *", {
        opacity: 0, y: 24, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".values-header", start: "top 82%", once: true },
      });
      gsap.from(".value-item", {
        opacity: 0, y: 28, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".values-grid", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#1a2e1a" }}>
      <div className="max-w-7xl mx-auto">
        <div className="values-header flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
            <span className="label-text" style={{ color: "rgba(212,175,55,0.75)", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
              WHAT DRIVES US
            </span>
            <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
          </div>
          <h2 className="heading-lg" style={{ color: "#f5f0e6" }}>
            Our Core <em style={{ color: "#d4af37", fontStyle: "italic" }}>Values</em>
          </h2>
        </div>

        <div
          className="values-grid grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "1px", backgroundColor: "rgba(245,240,230,0.07)" }}
        >
          {values.map((value) => (
            <div
              key={value.number}
              className="value-item flex gap-8 p-10 md:p-12"
              style={{ backgroundColor: "#1a2e1a" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 300,
                  fontSize: "2.5rem",
                  color: "rgba(245,240,230,0.07)",
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                {value.number}
              </span>
              <div className="flex flex-col gap-4">
                <h3 className="heading-sm" style={{ color: "#f5f0e6" }}>{value.title}</h3>
                <p className="body-sm" style={{ color: "rgba(245,240,230,0.42)", lineHeight: 1.85 }}>
                  {value.description}
                </p>
                <span className="block h-px w-8" style={{ backgroundColor: "rgba(212,175,55,0.25)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
