"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-hero-label", { opacity: 0, y: 14, duration: 0.7, ease: "power2.out", delay: 0.2 });
      gsap.from(".about-hero-h1 > div", { y: "110%", duration: 1.1, ease: "expo.out", stagger: 0.1, delay: 0.35 });
      gsap.from(".about-hero-body", { opacity: 0, y: 18, duration: 0.8, ease: "power2.out", delay: 0.7 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-end pb-20 overflow-hidden"
      style={{ backgroundColor: "#0d150d", minHeight: "65vh", paddingTop: "10rem" }}
    >
      {/* Botanical pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.025 }} aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="about-botanical" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M60 10C60 10 40 30 40 55C40 72 50 80 60 85C70 80 80 72 80 55C80 30 60 10 60 10Z" fill="none" stroke="#f5f0e6" strokeWidth="0.8" />
              <path d="M60 35C60 35 45 42 40 55M60 35C60 35 75 42 80 55" fill="none" stroke="#f5f0e6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-botanical)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="about-hero-label flex items-center gap-3 mb-8">
          <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.6 }} />
          <span className="label-text" style={{ color: "rgba(212,175,55,0.75)", fontSize: "0.6rem", letterSpacing: "0.3em" }}>
            ABOUT THE STUDIO
          </span>
        </div>

        <h1 className="about-hero-h1 mb-8" style={{ maxWidth: "800px" }}>
          <div className="overflow-hidden">
            <div className="heading-xl" style={{ color: "#f5f0e6" }}>We shape the land</div>
          </div>
          <div className="overflow-hidden">
            <div className="heading-xl" style={{ color: "#f5f0e6" }}>around <em style={{ color: "#d4af37", fontStyle: "italic" }}>how you live</em></div>
          </div>
        </h1>

        <p
          className="about-hero-body body-base"
          style={{ color: "rgba(245,240,230,0.45)", maxWidth: "480px", lineHeight: 1.9 }}
        >
          Founded in Hyderabad in 2009. A design studio that believes outdoor space
          is not decoration — it is the architecture of your daily life.
        </p>
      </div>
    </section>
  );
}
