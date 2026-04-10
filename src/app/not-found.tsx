import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0d150d" }}
    >
      {/* Botanical pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.025 }} aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="404-botanical" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M60 10C60 10 40 30 40 55C40 72 50 80 60 85C70 80 80 72 80 55C80 30 60 10 60 10Z" fill="none" stroke="#f5f0e6" strokeWidth="0.8" />
              <path d="M60 35C60 35 45 42 40 55M60 35C60 35 75 42 80 55" fill="none" stroke="#f5f0e6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#404-botanical)" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-6 flex flex-col items-center gap-8">
        <span
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 300,
            fontSize: "clamp(6rem, 20vw, 16rem)",
            color: "rgba(245,240,230,0.04)",
            lineHeight: 1,
            userSelect: "none",
          }}
          aria-hidden="true"
        >
          404
        </span>

        <div className="flex items-center gap-3 -mt-10">
          <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.5 }} />
          <span className="label-text" style={{ color: "rgba(212,175,55,0.65)", fontSize: "0.6rem", letterSpacing: "0.3em" }}>
            PAGE NOT FOUND
          </span>
          <span className="block h-px w-8" style={{ backgroundColor: "#d4af37", opacity: 0.5 }} />
        </div>

        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 300,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            color: "#f5f0e6",
            lineHeight: 1.15,
          }}
        >
          This path leads
          <br />
          <em style={{ color: "#d4af37", fontStyle: "italic" }}>nowhere.</em>
        </h1>

        <p
          className="body-sm"
          style={{ color: "rgba(245,240,230,0.4)", maxWidth: "360px", lineHeight: 1.85 }}
        >
          The page you&apos;re looking for has been moved or doesn&apos;t exist.
          Let&apos;s get you back to solid ground.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <Link
            href="/"
            className="label-text px-9 py-4 transition-all duration-300"
            style={{
              fontSize: "0.66rem",
              letterSpacing: "0.22em",
              backgroundColor: "#d4af37",
              color: "#0d150d",
            }}
          >
            RETURN HOME
          </Link>
          <Link
            href="/portfolio"
            className="label-text px-9 py-4 border transition-all duration-300"
            style={{
              fontSize: "0.66rem",
              letterSpacing: "0.22em",
              color: "rgba(245,240,230,0.55)",
              borderColor: "rgba(245,240,230,0.15)",
            }}
          >
            VIEW OUR WORK
          </Link>
        </div>
      </div>
    </section>
  );
}
