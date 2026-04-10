"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stats-left > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12,
        scrollTrigger: { trigger: ".stats-left", start: "top 82%", once: true },
      });

      const counterEls = document.querySelectorAll(".stat-counter");
      counterEls.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-target") || "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });

      gsap.from(".stat-cell", {
        opacity: 0, y: 24, duration: 0.8, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".stats-grid", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#1a2e1a" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left text */}
          <div className="stats-left flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
              <span className="label-text" style={{ color: "rgba(212,175,55,0.75)", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                OUR IMPACT
              </span>
            </div>
            <h2 className="heading-lg" style={{ color: "#f5f0e6" }}>
              Numbers that
              <br />
              <em style={{ color: "#d4af37", fontStyle: "italic" }}>speak for themselves</em>
            </h2>
            <p className="body-base" style={{ color: "rgba(245,240,230,0.42)", maxWidth: "320px", lineHeight: 1.9 }}>
              15 years of transforming Hyderabad&apos;s finest outdoor spaces across residential, commercial, and hospitality sectors.
            </p>
          </div>

          {/* Stats grid */}
          <div
            className="stats-grid grid grid-cols-2"
            style={{ gap: "1px", backgroundColor: "rgba(245,240,230,0.07)" }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-cell flex flex-col gap-4 p-8 md:p-10"
                style={{ backgroundColor: "#1a2e1a" }}
              >
                <div className="flex items-baseline gap-1">
                  <span
                    className="stat-counter"
                    data-target={stat.value}
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 300,
                      fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
                      color: "#f5f0e6",
                      lineHeight: 1,
                    }}
                  >
                    0
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 300,
                      fontSize: "clamp(2rem, 3.5vw, 3rem)",
                      color: "#d4af37",
                      lineHeight: 1,
                    }}
                  >
                    {stat.suffix}
                  </span>
                </div>
                <span
                  className="label-text"
                  style={{ fontSize: "0.6rem", letterSpacing: "0.22em", color: "rgba(245,240,230,0.3)" }}
                >
                  {stat.label.toUpperCase()}
                </span>
                <span
                  className="block h-px w-6"
                  style={{ backgroundColor: "rgba(212,175,55,0.3)" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
