"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, x: "100%" },
        { opacity: 1, x: "0%", duration: 0.55, ease: "expo.out" }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(drawerRef.current, {
        opacity: 0,
        x: "100%",
        duration: 0.4,
        ease: "expo.in",
      });
    }
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#faf7f2]/95 backdrop-blur-md shadow-[0_1px_0_rgba(13,21,13,0.08)]"
            : "bg-transparent"
        )}
        style={{ height: scrolled ? "64px" : "80px" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <svg
              width="32"
              height="36"
              viewBox="0 0 32 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0"
            >
              <path
                d="M16 2L16 34M16 2C16 2 8 8 8 16C8 22 12 26 16 28C20 26 24 22 24 16C24 8 16 2 16 2Z"
                stroke={scrolled ? "#1a2e1a" : "#f5f0e6"}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-500"
              />
              <path
                d="M16 12C16 12 10 15 8 20M16 12C16 12 22 15 24 20"
                stroke={scrolled ? "#4d6e44" : "#d4af37"}
                strokeWidth="1"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span
                className="transition-all duration-500"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 300,
                  fontSize: "1.35rem",
                  color: scrolled ? "#0d150d" : "#f5f0e6",
                  lineHeight: 1,
                }}
              >
                Sequoia
              </span>
              <span
                className="label-text transition-all duration-500 mt-0.5"
                style={{
                  fontSize: "0.52rem",
                  letterSpacing: "0.28em",
                  color: scrolled ? "#4d6e44" : "rgba(212,175,55,0.7)",
                }}
              >
                LANDSCAPE SOLUTIONS
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className="relative group"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontWeight: 400,
                    fontSize: "0.8125rem",
                    letterSpacing: "0.06em",
                    color: scrolled
                      ? isActive
                        ? "#0d150d"
                        : "rgba(13,21,13,0.55)"
                      : isActive
                        ? "#f5f0e6"
                        : "rgba(245,240,230,0.55)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px transition-all duration-300"
                    style={{
                      backgroundColor: scrolled ? "#0d150d" : "#d4af37",
                      width: isActive ? "100%" : "0%",
                    }}
                  />
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: scrolled ? "#0d150d" : "#f5f0e6" }}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phoneFormatted}`}
              className="label-text transition-colors duration-300"
              style={{
                fontSize: "0.65rem",
                color: scrolled ? "rgba(13,21,13,0.4)" : "rgba(245,240,230,0.35)",
              }}
            >
              {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              className="label-text px-5 py-2.5 border transition-all duration-300"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                color: scrolled ? "rgba(13,21,13,0.7)" : "rgba(245,240,230,0.7)",
                borderColor: scrolled
                  ? "rgba(13,21,13,0.2)"
                  : "rgba(245,240,230,0.25)",
              }}
            >
              BEGIN A PROJECT
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block transition-all duration-300"
                style={{
                  width: i === 1 ? 16 : 22,
                  height: 1.2,
                  backgroundColor: scrolled ? "#0d150d" : "#f5f0e6",
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed inset-0 z-[60] flex flex-col"
        style={{
          backgroundColor: "#0d150d",
          opacity: 0,
          transform: "translateX(100%)",
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(245,240,230,0.06)]">
          <span
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 300,
              fontSize: "1.25rem",
              color: "#f5f0e6",
            }}
          >
            Sequoia
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-9 h-9 flex items-center justify-center border border-[rgba(245,240,230,0.12)]"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 1L13 13M13 1L1 13"
                stroke="rgba(245,240,230,0.6)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="py-4 border-b border-[rgba(245,240,230,0.05)] flex items-center justify-between group"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontWeight: 300,
                fontSize: "clamp(1.8rem, 6vw, 2.2rem)",
                color:
                  pathname === link.href
                    ? "#d4af37"
                    : "rgba(245,240,230,0.75)",
                transitionDelay: `${i * 40}ms`,
              }}
            >
              {link.label}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 -rotate-45"
              >
                <path
                  d="M2 8H14M14 8L9 3M14 8L9 13"
                  stroke="#d4af37"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          ))}
        </nav>

        <div className="px-8 pb-10 border-t border-[rgba(245,240,230,0.06)] pt-7 space-y-3">
          <a
            href={`tel:${siteConfig.phoneFormatted}`}
            className="block body-sm"
            style={{ color: "rgba(245,240,230,0.4)" }}
          >
            {siteConfig.phone}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="block body-sm"
            style={{ color: "rgba(245,240,230,0.4)" }}
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </>
  );
}
