"use client";

interface BotanicalCardProps {
  heroColor: string;
  accentColor?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  patternId: string;
}

export default function BotanicalCard({
  heroColor,
  accentColor,
  children,
  className = "",
  style,
  patternId,
}: BotanicalCardProps) {
  const accent = accentColor || heroColor;

  return (
    <div
      className={`absolute inset-0 ${className}`}
      style={{ backgroundColor: heroColor, ...style }}
    >
      {/* Radial glow from top-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 75% 20%, ${accent}55 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Counter-glow from bottom-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 45% at 15% 88%, ${accent}28 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Corner accent marks */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.25 }} aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <line x1="0" y1="0" x2="18" y2="0" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="0" y1="0" x2="0" y2="18" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="100%" y1="0" x2="calc(100% - 18px)" y2="0" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="100%" y1="0" x2="100%" y2="18" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="0" y1="100%" x2="18" y2="100%" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="0" y1="100%" x2="0" y2="calc(100% - 18px)" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="100%" y1="100%" x2="calc(100% - 18px)" y2="100%" stroke="#d4af37" strokeWidth="0.7" />
          <line x1="100%" y1="100%" x2="100%" y2="calc(100% - 18px)" stroke="#d4af37" strokeWidth="0.7" />
        </svg>
      </div>

      {/* Botanical SVG pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.09 }}
        aria-hidden="true"
      >
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id={patternId}
              x="0"
              y="0"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M50 5C50 5 32 22 32 44C32 58 40 66 50 70C60 66 68 58 68 44C68 22 50 5 50 5Z"
                fill="none"
                stroke="#f5f0e6"
                strokeWidth="0.6"
              />
              <path
                d="M50 26C50 26 38 32 34 44M50 26C50 26 62 32 66 44"
                fill="none"
                stroke="#f5f0e6"
                strokeWidth="0.4"
              />
              <path
                d="M20 55C20 55 30 40 40 50C50 60 55 45 65 55C75 65 85 50 90 55"
                fill="none"
                stroke="#f5f0e6"
                strokeWidth="0.35"
              />
              <circle cx="50" cy="85" r="2" fill="none" stroke="#f5f0e6" strokeWidth="0.4" />
              <path d="M10 20 Q20 10 30 20 Q20 30 10 20Z" fill="none" stroke="#f5f0e6" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      {/* Fine grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.04 }}
        aria-hidden="true"
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={`${patternId}-grid`}
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M40 0 L0 0 0 40" fill="none" stroke="#f5f0e6" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId}-grid)`} />
        </svg>
      </div>

      {children}
    </div>
  );
}
