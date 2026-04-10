"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const container = containerRef.current;
    const progressBar = progressRef.current;
    const percent = percentRef.current;
    if (!container || !progressBar || !percent) return;

    document.body.style.overflow = "hidden";

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(obj.val);
        if (percent) percent.textContent = `${v}`;
        if (progressBar) progressBar.style.width = `${v}%`;
      },
    })
      .to(
        container,
        {
          yPercent: -100,
          duration: 0.9,
          ease: "expo.inOut",
          delay: 0.2,
        },
        "+=0.1"
      )
      .set(container, { display: "none" });

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      role="presentation"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ backgroundColor: "#0d150d" }}
    >
      <div className="w-full max-w-xs px-8 flex flex-col items-center gap-8">
        <div className="text-center">
          <p
            className="label-text"
            style={{ color: "#d4af37", letterSpacing: "0.32em" }}
          >
            SEQUOIA
          </p>
          <p
            className="label-text mt-1"
            style={{ color: "rgba(245,240,230,0.3)", letterSpacing: "0.22em", fontSize: "0.55rem" }}
          >
            LANDSCAPE SOLUTIONS
          </p>
        </div>

        <div className="w-full">
          <div
            className="w-full h-px mb-3"
            style={{ backgroundColor: "rgba(245,240,230,0.08)" }}
          >
            <div
              ref={progressRef}
              className="h-full transition-none"
              style={{ width: "0%", backgroundColor: "#d4af37" }}
            />
          </div>
          <div className="flex justify-between items-center">
            <span
              className="label-text"
              style={{ color: "rgba(245,240,230,0.25)", fontSize: "0.6rem" }}
            >
              LOADING
            </span>
            <span
              ref={percentRef}
              style={{
                fontFamily: "var(--font-cormorant)",
                color: "rgba(245,240,230,0.4)",
                fontSize: "0.85rem",
              }}
            >
              0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
