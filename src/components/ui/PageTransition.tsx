"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = overlayRef.current;
    if (!el) return;

    const tl = gsap.timeline();
    tl.set(el, { scaleY: 0, transformOrigin: "bottom", display: "block" })
      .to(el, { scaleY: 1, duration: 0.45, ease: "power3.inOut" })
      .to(el, { scaleY: 0, transformOrigin: "top", duration: 0.45, ease: "power3.inOut", delay: 0.05 })
      .set(el, { display: "none" });
  }, [pathname]);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    gsap.set(el, { display: "none" });
  }, []);

  return (
    <div
      ref={overlayRef}
      className="page-transition-overlay"
      aria-hidden="true"
    />
  );
}
