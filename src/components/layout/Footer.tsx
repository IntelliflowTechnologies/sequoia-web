"use client";

import Link from "next/link";
import { navLinks, siteConfig, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0a150a" }}>
      {/* Top CTA band */}
      <div className="border-b border-[rgba(245,240,230,0.06)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p
              className="label-text mb-5"
              style={{ color: "#d4af37", fontSize: "0.6rem", letterSpacing: "0.3em" }}
            >
              START YOUR PROJECT
            </p>
            <h2
              className="heading-lg"
              style={{ color: "#f5f0e6", lineHeight: 1.0 }}
            >
              Ready to transform
              <br />
              <em style={{ color: "#d4af37", fontStyle: "italic" }}>
                your landscape?
              </em>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="label-text px-8 py-4 text-center transition-all duration-300"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                backgroundColor: "#4d6e44",
                color: "#f5f0e6",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#3d5634";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#4d6e44";
              }}
            >
              GET FREE CONSULTATION
            </Link>
            <a
              href={`tel:${siteConfig.phoneFormatted}`}
              className="label-text px-8 py-4 border text-center transition-all duration-300"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                color: "rgba(245,240,230,0.55)",
                borderColor: "rgba(245,240,230,0.15)",
              }}
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Col 1 — Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="26" height="30" viewBox="0 0 32 36" fill="none">
                <path
                  d="M16 2L16 34M16 2C16 2 8 8 8 16C8 22 12 26 16 28C20 26 24 22 24 16C24 8 16 2 16 2Z"
                  stroke="#f5f0e6"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.6"
                />
                <path
                  d="M16 12C16 12 10 15 8 20M16 12C16 12 22 15 24 20"
                  stroke="#d4af37"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontWeight: 300,
                    fontSize: "1.1rem",
                    color: "#f5f0e6",
                    lineHeight: 1,
                    opacity: 0.85,
                  }}
                >
                  Sequoia
                </span>
                <span
                  className="label-text mt-0.5"
                  style={{
                    fontSize: "0.48rem",
                    letterSpacing: "0.26em",
                    color: "rgba(212,175,55,0.55)",
                  }}
                >
                  LANDSCAPE SOLUTIONS
                </span>
              </div>
            </div>
            <p
              className="body-sm mb-7"
              style={{ color: "rgba(245,240,230,0.38)", maxWidth: "220px" }}
            >
              Hyderabad&apos;s only landscape design studio. Shaping outdoor environments since 2009.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                {
                  href: siteConfig.social.instagram,
                  label: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                },
                {
                  href: siteConfig.social.linkedin,
                  label: "LinkedIn",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 flex items-center justify-center border transition-all duration-300"
                  style={{
                    borderColor: "rgba(245,240,230,0.12)",
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="rgba(245,240,230,0.4)"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p
              className="label-text mb-6"
              style={{ color: "#d4af37", fontSize: "0.6rem", letterSpacing: "0.3em" }}
            >
              NAVIGATION
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="body-sm group flex items-center gap-2 transition-colors duration-200"
                    style={{ color: "rgba(245,240,230,0.42)" }}
                  >
                    <span className="w-0 group-hover:w-3.5 h-px transition-all duration-300" style={{ backgroundColor: "#d4af37" }} />
                    <span className="group-hover:text-[rgba(245,240,230,0.75)] transition-colors duration-200">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div>
            <p
              className="label-text mb-6"
              style={{ color: "#d4af37", fontSize: "0.6rem", letterSpacing: "0.3em" }}
            >
              OUR SERVICES
            </p>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="body-sm group flex items-center gap-2 transition-colors duration-200"
                    style={{ color: "rgba(245,240,230,0.42)" }}
                  >
                    <span className="w-0 group-hover:w-3.5 h-px transition-all duration-300" style={{ backgroundColor: "#d4af37" }} />
                    <span className="group-hover:text-[rgba(245,240,230,0.75)] transition-colors duration-200">
                      {service.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <p
              className="label-text mb-6"
              style={{ color: "#d4af37", fontSize: "0.6rem", letterSpacing: "0.3em" }}
            >
              CONTACT
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="rgba(245,240,230,0.25)" />
                </svg>
                <span className="body-sm" style={{ color: "rgba(245,240,230,0.4)", lineHeight: 1.6 }}>
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="rgba(245,240,230,0.25)" />
                </svg>
                <a
                  href={`tel:${siteConfig.phoneFormatted}`}
                  className="body-sm transition-colors duration-200 hover:text-[rgba(245,240,230,0.7)]"
                  style={{ color: "rgba(245,240,230,0.4)" }}
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="rgba(245,240,230,0.25)" />
                </svg>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="body-sm transition-colors duration-200 hover:text-[rgba(245,240,230,0.7)]"
                  style={{ color: "rgba(245,240,230,0.4)" }}
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" fill="rgba(245,240,230,0.25)" />
                </svg>
                <span className="body-sm" style={{ color: "rgba(245,240,230,0.4)" }}>
                  Mon–Sat: 9:00 AM – 6:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[rgba(245,240,230,0.06)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="label-text"
            style={{
              fontSize: "0.58rem",
              letterSpacing: "0.18em",
              color: "rgba(245,240,230,0.2)",
            }}
          >
            © 2025 SEQUOIA LANDSCAPE SOLUTIONS. ALL RIGHTS RESERVED.
          </p>
          <p
            className="label-text"
            style={{
              fontSize: "0.58rem",
              letterSpacing: "0.18em",
              color: "rgba(245,240,230,0.2)",
            }}
          >
            HYDERABAD, TELANGANA, INDIA
          </p>
        </div>
      </div>
    </footer>
  );
}
