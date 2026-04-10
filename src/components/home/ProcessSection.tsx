"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-header > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12,
        scrollTrigger: { trigger: ".process-header", start: "top 82%", once: true },
      });
      gsap.from(".process-step", {
        opacity: 0, x: 30, duration: 0.8, ease: "power2.out", stagger: 0.12,
        scrollTrigger: { trigger: ".process-steps", start: "top 80%", once: true },
      });
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-steps",
              start: "top 70%",
              end: "bottom 80%",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#0d150d" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">

          {/* Left — sticky header */}
          <div className="process-header lg:col-span-2 lg:sticky lg:top-28 lg:self-start flex flex-col gap-7">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
                <span className="label-text" style={{ color: "rgba(212,175,55,0.75)", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                  HOW WE WORK
                </span>
              </div>
              <h2 className="heading-lg" style={{ color: "#f5f0e6" }}>
                Our Five&#8209;Stage
                <br />
                <em style={{ color: "#d4af37", fontStyle: "italic" }}>Design Process</em>
              </h2>
            </div>
            <p className="body-sm" style={{ color: "rgba(245,240,230,0.4)", maxWidth: "300px", lineHeight: 1.9 }}>
              Every project begins with a conversation, not a quote. Our methodology ensures no detail is assumed, no assumption is made.
            </p>

            {/* Botanical ring decoration */}
            <svg width="140" height="140" viewBox="0 0 140 140" fill="none" aria-hidden="true" style={{ opacity: 0.06 }}>
              <circle cx="70" cy="70" r="65" stroke="#f5f0e6" strokeWidth="0.8" />
              <circle cx="70" cy="70" r="50" stroke="#f5f0e6" strokeWidth="0.5" />
              <path d="M70 5C70 5 50 25 50 55C50 78 60 88 70 93C80 88 90 78 90 55C90 25 70 5 70 5Z" stroke="#f5f0e6" strokeWidth="0.8" fill="none" />
              <path d="M70 30C70 30 55 40 50 55M70 30C70 30 85 40 90 55" stroke="#f5f0e6" strokeWidth="0.5" fill="none" />
            </svg>
          </div>

          {/* Right — steps */}
          <div className="process-steps lg:col-span-3 relative">
            {/* Background line */}
            <div
              className="absolute left-5 top-5 bottom-5 w-px"
              style={{ backgroundColor: "rgba(245,240,230,0.06)" }}
            />
            {/* Animated fill line */}
            <div
              ref={lineRef}
              className="absolute left-5 top-5 bottom-5 w-px origin-top"
              style={{ backgroundColor: "rgba(212,175,55,0.35)", transform: "scaleY(0)" }}
            />

            <div className="space-y-0">
              {processSteps.map((step, i) => (
                <div
                  key={step.number}
                  className="process-step flex gap-8 pb-12 last:pb-0 relative"
                >
                  {/* Circle */}
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center border relative z-10"
                    style={{
                      borderColor: "rgba(245,240,230,0.12)",
                      backgroundColor: "#0d150d",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontWeight: 300,
                        fontSize: "0.85rem",
                        color: "rgba(245,240,230,0.5)",
                        lineHeight: 1,
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="pt-1.5 flex-1">
                    <span
                      className="label-text mb-3 block"
                      style={{ fontSize: "0.58rem", letterSpacing: "0.25em", color: "#d4af37", opacity: 0.7 }}
                    >
                      STAGE {step.number}
                    </span>
                    <h3
                      className="heading-sm mb-3"
                      style={{ color: "#f5f0e6" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="body-sm"
                      style={{ color: "rgba(245,240,230,0.42)", lineHeight: 1.85 }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
