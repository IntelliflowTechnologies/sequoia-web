"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StudioStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-left > *", {
        opacity: 0, y: 28, duration: 0.9, ease: "power2.out", stagger: 0.12,
        scrollTrigger: { trigger: ".story-left", start: "top 82%", once: true },
      });
      gsap.from(".story-quote", {
        opacity: 0, y: 32, duration: 1.0, ease: "expo.out",
        scrollTrigger: { trigger: ".story-quote", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left — body text */}
          <div className="story-left flex flex-col gap-7">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
                <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                  OUR STORY
                </span>
              </div>
              <h2 className="heading-lg" style={{ color: "#0d150d" }}>
                Fifteen years of
                <br />
                <em style={{ color: "#4d6e44", fontStyle: "italic" }}>designing with intention</em>
              </h2>
            </div>
            <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
              Sequoia began in 2009 with a simple conviction: that landscape design in India was being treated as an afterthought. Developers were bringing in landscape architects after the architecture was done. Homeowners were calling contractors after the house was built. The land was always last.
            </p>
            <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
              We set out to change that. Today, our clients engage us before the architect finalises the site plan. We work at the intersection of design, ecology, and lived experience — creating outdoor environments that are deeply considered from the first drawing to the last stone.
            </p>
            <p className="body-base" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.9 }}>
              Based in Raidurgam, Hyderabad, we work across the city and beyond — from farmhouse estates in Shankarpally and Chevella to corporate campuses in HITEC City and luxury villas in Jubilee Hills.
            </p>
          </div>

          {/* Right — large pull-quote */}
          <div className="story-quote flex flex-col justify-center">
            <blockquote
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 300,
                fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
                color: "#0d150d",
                lineHeight: 1.4,
                borderLeft: "2px solid #4d6e44",
                paddingLeft: "2rem",
              }}
            >
              &ldquo;Fifteen years ago, we asked a simple question: why should outdoor space be an afterthought?
              <br /><br />
              <em style={{ color: "#4d6e44" }}>We are still answering it.</em>&rdquo;
            </blockquote>
            <p
              className="label-text mt-8 ml-8"
              style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "rgba(13,21,13,0.3)" }}
            >
              MS. PRIYA S.V. — FOUNDER
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
