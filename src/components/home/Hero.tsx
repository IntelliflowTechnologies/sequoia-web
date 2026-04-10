"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig, stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Gold particle positions for papaya leaf (wider spread): [cx, cy, radius, baseOpacity]
const PARTICLES: [number, number, number, number][] = [
  [198, -145, 2.5, 0.82], [212, -58, 1.5, 0.60], [205,  25, 3.0, 0.90],
  [196, 108,  1.8, 0.55], [180, 170,  2.0, 0.72],
  [-200, -148, 2.0, 0.74], [-214, -60, 1.5, 0.58], [-208, 22, 2.5, 0.84],
  [-198, 105,  1.8, 0.52], [-182, 168, 1.5, 0.44],
  [32,  -258,  2.0, 0.68], [-40, -268, 1.5, 0.52], [78, -242, 1.2, 0.60],
  [-76, -250,  2.0, 0.66],
  [48,  228,   1.8, 0.50], [-50, 236, 1.5, 0.44], [22, 245, 1.0, 0.38],
  [152, -165,  1.5, 0.56], [-154, -162, 1.2, 0.50],
  [194,  18,   1.8, 0.62], [-196,  15, 1.5, 0.56],
  [230, -95,   1.0, 0.35], [-232, -90, 1.0, 0.30],
  [220,  65,   1.2, 0.40], [-222,  68, 0.8, 0.26],
  [130, -200,  1.2, 0.52], [-132, -196, 1.5, 0.48],
  [192, -205,  1.8, 0.64], [-194, -202, 1.3, 0.52],
];

const HEADLINE = [
  { text: "Design.",          accent: false },
  { text: "Plant.",           accent: false },
  { text: "Transform",        accent: false },
  { text: "your landscape.",  accent: true  },
];

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const labelRef    = useRef<HTMLDivElement>(null);
  const hlinesRef   = useRef<HTMLDivElement[]>([]);
  const subtextRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const leafRef     = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Entry timeline ──
      const tl = gsap.timeline({ delay: 1.5 });

      tl.to(overlayRef.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
        .from(labelRef.current,    { opacity: 0, y: 10, duration: 0.7, ease: "power3.out" }, "-=0.2")
        .from(hlinesRef.current,   { yPercent: 110, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }, "-=0.5")
        .from(subtextRef.current,  { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" }, "-=0.6")
        .from(ctaRef.current,      { opacity: 0, y: 16, duration: 0.7, ease: "power2.out" }, "-=0.55")
        .from(statsRef.current,    { opacity: 0, y: 10, duration: 0.6, ease: "power2.out" }, "-=0.45")
        .from(leafRef.current,     { opacity: 0, scale: 0.86, duration: 1.5, ease: "expo.out" }, "-=1.3")
        .from(watermarkRef.current,{ opacity: 0, duration: 2.0, ease: "power1.out" }, "-=1.2");

      // ── Papaya leaf broken-off tumble (pivot at stem base) ──
      if (leafRef.current) {
        gsap.set(leafRef.current, { transformOrigin: "50% 88%" });
        // Main falling rotation — heavier swing than banana leaf
        gsap.to(leafRef.current, {
          rotation: 24, y: 22, x: -16,
          duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1,
        });
        // Secondary air-resistance counter-drift
        gsap.to(leafRef.current, {
          x: 10, y: -8,
          duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2,
        });
        // Scale breathe
        gsap.to(leafRef.current, {
          scale: 1.022,
          duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2,
        });
      }

      // ── Particle twinkle + float ──
      gsap.utils.toArray<Element>(".lf-particle").forEach((el, i) => {
        const delay = (i * 0.31) % 4;
        const dur   = 1.1 + (i * 0.23) % 2.5;
        gsap.to(el, { opacity: 0.04, duration: dur, ease: "sine.inOut", yoyo: true, repeat: -1, delay });
        gsap.to(el, { y: -7 + (i % 4) * 4, x: -4 + (i % 3) * 3, duration: dur * 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: delay + 0.4 });
      });

      // ── Scroll parallax on leaf ──
      gsap.to(leafRef.current, {
        yPercent: -12, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — Sequoia Landscape Solutions"
      className="relative overflow-hidden"
      style={{ minHeight: "100svh", background: "linear-gradient(150deg, #030803 0%, #060e06 45%, #0d150d 100%)" }}
    >
      {/* SEQUOIA watermark */}
      <div ref={watermarkRef} className="absolute bottom-0 left-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <span style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300, fontSize: "clamp(9rem, 22vw, 22rem)", color: "rgba(245,240,230,0.022)", lineHeight: 0.85, letterSpacing: "-0.02em", whiteSpace: "nowrap", userSelect: "none", marginLeft: "-0.04em", display: "block" }}>
          SEQUOIA
        </span>
      </div>

      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`, opacity: 0.38 }}
      />

      {/* Entry overlay wipe */}
      <div ref={overlayRef} className="absolute inset-0 z-40" style={{ backgroundColor: "#030803" }} />

      {/* ═══════════════════════════════════════
            MAIN GRID: left typography / right leaf
          ═══════════════════════════════════════ */}
      <div
        className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-0"
        style={{ minHeight: "100svh", paddingTop: "6rem", paddingBottom: "3rem" }}
      >

        {/* ── LEFT: TYPOGRAPHY ── */}
        <div className="flex flex-col justify-between py-4 lg:py-10">

          {/* Label */}
          <div ref={labelRef} className="flex items-center gap-4">
            <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.3em", color: "rgba(212,175,55,0.55)" }}>01</span>
            <span className="block h-px w-6" style={{ backgroundColor: "rgba(212,175,55,0.35)" }} />
            <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.28em", color: "rgba(245,240,230,0.28)" }}>
              LANDSCAPE ARCHITECTURE · HYDERABAD
            </span>
          </div>

          {/* Headline */}
          <div className="flex-1 flex flex-col justify-center my-8 lg:my-0">
            <h1 className="mb-8 lg:mb-10">
              {HEADLINE.map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <div
                    ref={(el) => { if (el) hlinesRef.current[i] = el; }}
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontWeight: 600,
                      fontSize: "clamp(4rem, 8.5vw, 10rem)",
                      lineHeight: 0.92,
                      letterSpacing: "-0.025em",
                      color: line.accent ? "#d4af37" : "#f5f0e6",
                      fontStyle: line.accent ? "italic" : "normal",
                      display: "block",
                    }}
                  >
                    {line.text}
                  </div>
                </div>
              ))}
            </h1>

            {/* Subtext */}
            <p ref={subtextRef} className="body-base mb-10" style={{ color: "rgba(245,240,230,0.38)", maxWidth: "36ch", lineHeight: 1.9, fontSize: "clamp(0.9rem, 1vw, 1rem)" }}>
              Hyderabad&apos;s premier landscape design studio — crafting bespoke outdoor environments where every element tells a story.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="label-text inline-flex items-center gap-3 px-8 py-4 group transition-colors duration-300"
                style={{ fontSize: "0.65rem", letterSpacing: "0.24em", backgroundColor: "#d4af37", color: "#060e06" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#c49b2e"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#d4af37"; }}
              >
                BEGIN YOUR PROJECT
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-300">
                  <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/portfolio"
                className="label-text inline-flex items-center gap-3 px-8 py-4 border group transition-all duration-300"
                style={{ fontSize: "0.65rem", letterSpacing: "0.24em", color: "rgba(245,240,230,0.52)", borderColor: "rgba(245,240,230,0.14)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,240,230,0.32)"; (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.88)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,240,230,0.14)"; (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.52)"; }}
              >
                EXPLORE WORK
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-300">
                  <path d="M2 8H14M14 8L9 3M14 8L9 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="flex items-center gap-8 lg:gap-12 pt-8" style={{ borderTop: "1px solid rgba(245,240,230,0.06)" }}>
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-0.5">
                  <span style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "#f5f0e6", lineHeight: 1 }}>{stat.value}</span>
                  <span style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300, fontSize: "clamp(1.2rem, 2vw, 1.8rem)", color: "#d4af37", lineHeight: 1 }}>{stat.suffix}</span>
                </div>
                <span className="label-text" style={{ fontSize: "0.52rem", letterSpacing: "0.2em", color: "rgba(245,240,230,0.26)" }}>{stat.label}</span>
              </div>
            ))}
            <a href={`tel:${siteConfig.phoneFormatted}`} className="ml-auto hidden lg:block label-text transition-colors duration-300" style={{ fontSize: "0.58rem", letterSpacing: "0.14em", color: "rgba(245,240,230,0.18)" }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.5)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(245,240,230,0.18)"; }}>
              {siteConfig.phone}
            </a>
          </div>
        </div>

        {/* ── RIGHT: BANANA LEAF floating in space ── */}
        <div className="hidden lg:flex items-center justify-center relative" style={{ overflow: "visible" }}>
          <div
            ref={leafRef}
            aria-hidden="true"
            style={{
              width: "clamp(280px, 34vw, 460px)",
              height: "clamp(300px, 36vw, 480px)",
              /* 45° right tilt — mid-fall orientation */
              transform: "rotate(45deg)",
              overflow: "visible",
              position: "relative",
            }}
          >
            <svg
              viewBox="-240 -285 480 520"
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
              style={{ overflow: "visible" }}
            >
              <defs>
                {/* Radial glow behind leaf */}
                <radialGradient id="lf-glow" cx="50%" cy="42%" r="56%">
                  <stop offset="0%"   stopColor="#326e18" stopOpacity="0.50" />
                  <stop offset="55%"  stopColor="#1a4a0a" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#060e06" stopOpacity="0"   />
                </radialGradient>
                {/* Left-right depth gradient */}
                <linearGradient id="lf-lr" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                  <stop offset="0%"   stopColor="#0c2806" />
                  <stop offset="18%"  stopColor="#1c4e0e" />
                  <stop offset="44%"  stopColor="#347220" />
                  <stop offset="50%"  stopColor="#4a8828" />
                  <stop offset="56%"  stopColor="#347220" />
                  <stop offset="82%"  stopColor="#1c4e0e" />
                  <stop offset="100%" stopColor="#0c2806" />
                </linearGradient>
                {/* Top-bottom lighting */}
                <linearGradient id="lf-tb" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                  <stop offset="0%"   stopColor="#7ec84a" stopOpacity="0.42" />
                  <stop offset="25%"  stopColor="#4a8828" stopOpacity="0.10" />
                  <stop offset="65%"  stopColor="#1c4e0e" stopOpacity="0"    />
                  <stop offset="100%" stopColor="#0c2806" stopOpacity="0.55" />
                </linearGradient>
                {/* Specular highlight top-left */}
                <linearGradient id="lf-spec" x1="0" y1="0" x2="0.6" y2="1" gradientUnits="objectBoundingBox">
                  <stop offset="0%"  stopColor="rgba(200,255,140,0.16)" />
                  <stop offset="40%" stopColor="rgba(200,255,140,0)"    />
                </linearGradient>
              </defs>

              {/* ── GLOW AURA ── */}
              <ellipse cx="0" cy="-10" rx="258" ry="292" fill="url(#lf-glow)" />

              {/* ════════════════════════════════════
                  PAPAYA LEAF — 7 palmate lobes
                  Stem at bottom, lobes radiating up
                  ════════════════════════════════════ */}
              {/* Layer 1: base fill */}
              <path
                d="
                  M 0,200
                  C 18,182 32,168 38,160
                  C 44,152 72,148 88,122
                  C 98,106 94,90 94,78
                  C 94,66 152,38 168,18
                  C 178,4 116,-24 106,-38
                  C 96,-52 134,-110 122,-140
                  C 112,-158 58,-165 46,-176
                  C 28,-194 14,-220 0,-235
                  C -14,-220 -28,-194 -46,-176
                  C -58,-165 -112,-158 -122,-140
                  C -134,-110 -96,-52 -106,-38
                  C -116,-24 -178,4 -168,18
                  C -152,38 -94,66 -94,78
                  C -94,90 -98,106 -88,122
                  C -72,148 -44,152 -38,160
                  C -32,168 -18,182 0,200
                  Z
                "
                fill="url(#lf-lr)"
              />
              {/* Layer 2: depth */}
              <path
                d="
                  M 0,200
                  C 18,182 32,168 38,160
                  C 44,152 72,148 88,122
                  C 98,106 94,90 94,78
                  C 94,66 152,38 168,18
                  C 178,4 116,-24 106,-38
                  C 96,-52 134,-110 122,-140
                  C 112,-158 58,-165 46,-176
                  C 28,-194 14,-220 0,-235
                  C -14,-220 -28,-194 -46,-176
                  C -58,-165 -112,-158 -122,-140
                  C -134,-110 -96,-52 -106,-38
                  C -116,-24 -178,4 -168,18
                  C -152,38 -94,66 -94,78
                  C -94,90 -98,106 -88,122
                  C -72,148 -44,152 -38,160
                  C -32,168 -18,182 0,200
                  Z
                "
                fill="url(#lf-tb)"
              />
              {/* Layer 3: specular */}
              <path
                d="
                  M 0,200
                  C 18,182 32,168 38,160
                  C 44,152 72,148 88,122
                  C 98,106 94,90 94,78
                  C 94,66 152,38 168,18
                  C 178,4 116,-24 106,-38
                  C 96,-52 134,-110 122,-140
                  C 112,-158 58,-165 46,-176
                  C 28,-194 14,-220 0,-235
                  C -14,-220 -28,-194 -46,-176
                  C -58,-165 -112,-158 -122,-140
                  C -134,-110 -96,-52 -106,-38
                  C -116,-24 -178,4 -168,18
                  C -152,38 -94,66 -94,78
                  C -94,90 -98,106 -88,122
                  C -72,148 -44,152 -38,160
                  C -32,168 -18,182 0,200
                  Z
                "
                fill="url(#lf-spec)"
              />

              {/* ── MAIN VEINS — radiating from petiole junction ── */}
              {/* Central midrib (to top lobe) */}
              <path d="M0,200 Q1,20 0,-235"   stroke="#0c2806" strokeWidth="4.5" fill="none" opacity="0.9" />
              <path d="M0,200 Q0.5,20 0,-235" stroke="#62b83c" strokeWidth="2.2" fill="none" opacity="0.65" />
              <path d="M0,200 Q0,20 -0.5,-232" stroke="rgba(170,245,100,0.28)" strokeWidth="0.9" fill="none" />

              {/* Vein to lower-right lobe (lobe 1R) — branches at y≈150 */}
              <path d="M0,150 Q44,138 88,122"   stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,150 Q44,136 88,122"   stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              {/* Sub-veins on lobe 1R */}
              <path d="M55,136 Q70,118 80,105"  stroke="rgba(98,184,60,0.32)" strokeWidth="0.9" fill="none" />
              <path d="M72,128 Q82,112 85,98"   stroke="rgba(98,184,60,0.28)" strokeWidth="0.8" fill="none" />

              {/* Vein to middle-right lobe (lobe 2R) — branches at y≈70 */}
              <path d="M0,70 Q85,46 168,18"     stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,70 Q84,44 168,18"     stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              {/* Sub-veins on lobe 2R */}
              <path d="M85,48 Q110,28 125,10"   stroke="rgba(98,184,60,0.30)" strokeWidth="0.9" fill="none" />
              <path d="M118,30 Q140,14 152,2"   stroke="rgba(98,184,60,0.26)" strokeWidth="0.8" fill="none" />

              {/* Vein to upper-right lobe (lobe 3R) — branches at y≈0 */}
              <path d="M0,0 Q60,-65 122,-140"    stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,0 Q60,-64 122,-140"    stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              {/* Sub-veins on lobe 3R */}
              <path d="M62,-65 Q82,-90 98,-115"  stroke="rgba(98,184,60,0.28)" strokeWidth="0.9" fill="none" />
              <path d="M90,-105 Q104,-124 112,-138" stroke="rgba(98,184,60,0.24)" strokeWidth="0.8" fill="none" />

              {/* MIRROR veins — left side */}
              <path d="M0,150 Q-44,138 -88,122"  stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,150 Q-44,136 -88,122"  stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              <path d="M-55,136 Q-70,118 -80,105" stroke="rgba(98,184,60,0.32)" strokeWidth="0.9" fill="none" />

              <path d="M0,70 Q-85,46 -168,18"    stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,70 Q-84,44 -168,18"    stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              <path d="M-85,48 Q-110,28 -125,10" stroke="rgba(98,184,60,0.30)" strokeWidth="0.9" fill="none" />

              <path d="M0,0 Q-60,-65 -122,-140"  stroke="#0c2806" strokeWidth="3.2" fill="none" opacity="0.8" />
              <path d="M0,0 Q-60,-64 -122,-140"  stroke="#62b83c" strokeWidth="1.6" fill="none" opacity="0.58" />
              <path d="M-62,-65 Q-82,-90 -98,-115" stroke="rgba(98,184,60,0.28)" strokeWidth="0.9" fill="none" />

              {/* Top lobe sub-veins */}
              <path d="M0,-140 Q8,-178 6,-210"   stroke="rgba(98,184,60,0.28)" strokeWidth="0.9" fill="none" />
              <path d="M0,-140 Q-8,-178 -6,-210" stroke="rgba(98,184,60,0.28)" strokeWidth="0.9" fill="none" />

              {/* ── PETIOLE (stem) ── */}
              {/* Broken end at top, ragged break mark */}
              <path d="M0,200 C-2,218 -4,235 -6,252" stroke="#1c4e0e" strokeWidth="6"   strokeLinecap="round" fill="none" />
              <path d="M0,200 C-1,218 -2,235 -3,252" stroke="#4a8828" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />
              {/* Break mark (jagged end of torn petiole) */}
              <path d="M-6,252 L-2,262 L-9,268 L-4,275" stroke="#4a8828" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />

              {/* ── GOLD PARTICLES ── */}
              {PARTICLES.map(([cx, cy, r, op], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill="#d4af37" opacity={op} className="lf-particle" />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute bottom-6 left-6 lg:left-12 z-20 flex items-center gap-4">
        <div className="w-px h-12 overflow-hidden" style={{ backgroundColor: "rgba(245,240,230,0.07)" }}>
          <div className="w-full scroll-line" style={{ height: "100%", backgroundColor: "#d4af37" }} />
        </div>
        <span className="label-text" style={{ fontSize: "0.46rem", letterSpacing: "0.28em", color: "rgba(245,240,230,0.18)" }}>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
