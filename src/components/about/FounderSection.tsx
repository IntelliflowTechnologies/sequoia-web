"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BotanicalCard from "@/components/ui/BotanicalCard";

gsap.registerPlugin(ScrollTrigger);

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".founder-image", {
        opacity: 0, x: -32, duration: 1.0, ease: "power2.out",
        scrollTrigger: { trigger: ".founder-image", start: "top 82%", once: true },
      });
      gsap.from(".founder-content > *", {
        opacity: 0, y: 24, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".founder-content", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#f0ebe0" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Image — col-span-2 */}
          <div className="founder-image lg:col-span-2">
            <div
              className="relative w-full"
              style={{ aspectRatio: "3/4" }}
            >
              <BotanicalCard heroColor="#2a4429" accentColor="#4d6e44" patternId="founder-portrait" />
              {/* Placeholder for portrait — replace with next/image when photography is available */}
              <div className="absolute inset-0 flex items-end p-6 z-10">
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{ background: "linear-gradient(to top, rgba(13,21,13,0.6), transparent)" }}
                />
                <div className="relative z-10">
                  <p
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 300,
                      fontSize: "0.9rem",
                      color: "rgba(245,240,230,0.5)",
                      letterSpacing: "0.12em",
                    }}
                  >
                    Priya S.V. — Principal Designer
                  </p>
                </div>
              </div>
              {/* Decorative corner accent */}
              <div
                className="absolute top-4 right-4 w-12 h-12 border"
                style={{ borderColor: "rgba(212,175,55,0.3)" }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-4 left-4 w-12 h-12 border"
                style={{ borderColor: "rgba(212,175,55,0.3)" }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Content — col-span-3 */}
          <div className="founder-content lg:col-span-3 flex flex-col gap-7">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
                <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                  THE FOUNDER
                </span>
              </div>
              <h2 className="heading-lg" style={{ color: "#0d150d" }}>
                Ms. Priya S.V.
              </h2>
              <p
                className="label-text mt-2"
                style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(13,21,13,0.4)" }}
              >
                FOUNDER & PRINCIPAL DESIGNER
              </p>
            </div>

            <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
              With over 15 years of landscape design practice in Hyderabad, Priya brings a rare combination of formal design training, ecological literacy, and deep familiarity with the specific conditions of the Deccan Plateau — its soils, its climate, its native plant communities, and the particular quality of its light.
            </p>
            <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
              She has led projects ranging from intimate private gardens to 12-acre corporate campuses, always with the same conviction: that every outdoor space deserves the same level of design intelligence as the building it surrounds.
            </p>

            <blockquote
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 300,
                fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                color: "#0d150d",
                lineHeight: 1.55,
                borderLeft: "2px solid rgba(77,110,68,0.4)",
                paddingLeft: "1.5rem",
              }}
            >
              &ldquo;I design with the conviction that a well-made landscape outlasts everything else about a building — and that it shapes the quality of life within it more than any interior ever could.&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
