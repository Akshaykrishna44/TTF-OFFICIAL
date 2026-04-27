const BLUE = "#29ABE2";
const PINK = "#E91E8C";

interface TTFLogoProps {
  height?: number;
  showTagline?: boolean;
  className?: string;
}

export function TTFLogo({ height = 44, showTagline = true, className = "" }: TTFLogoProps) {
  const VB_W = 270;
  const VB_H = showTagline ? 96 : 82;
  const width = (height / VB_H) * VB_W;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TTF Technologies"
    >
      {/* ── BUILDING ICON ─────────────────────────── */}

      {/* Pediment (triangle roof) */}
      <polygon points="4,22 53,2 102,22" fill={BLUE} />
      {/* Subtle inner lines on pediment */}
      <line x1="19" y1="16" x2="87" y2="16" stroke="white" strokeWidth="0.6" opacity="0.2" />
      <line x1="30" y1="11" x2="76" y2="11" stroke="white" strokeWidth="0.6" opacity="0.2" />

      {/* Top entablature bar */}
      <rect x="2" y="22" width="102" height="6" fill={BLUE} />
      {/* Frieze band */}
      <rect x="2" y="28" width="102" height="2" fill={BLUE} opacity="0.65" />

      {/* Columns — 4 pillars */}
      <rect x="5"  y="30" width="9" height="38" rx="1" fill={BLUE} />
      <rect x="27" y="30" width="9" height="38" rx="1" fill={BLUE} />
      <rect x="71" y="30" width="9" height="38" rx="1" fill={BLUE} />
      <rect x="93" y="30" width="9" height="38" rx="1" fill={BLUE} />

      {/* Globe ── center: (53, 50) r=18 */}
      {/* Dark backdrop so globe separates from columns */}
      <circle cx="53" cy="50" r="17.5" fill="#050b1f" opacity="0.85" />
      {/* Outer ring — bright white so it's always visible */}
      <circle cx="53" cy="50" r="18" fill="none" stroke="white" strokeWidth="2.2" opacity="0.95" />

      {/* Latitude lines — white */}
      <line x1="35.5" y1="50" x2="70.5" y2="50" stroke="white" strokeWidth="1.4" opacity="0.85" />
      <line x1="37.5" y1="42" x2="68.5" y2="42" stroke="white" strokeWidth="1.1" opacity="0.7" />
      <line x1="37.5" y1="58" x2="68.5" y2="58" stroke="white" strokeWidth="1.1" opacity="0.7" />

      {/* Central longitude ellipse — white */}
      <ellipse cx="53" cy="50" rx="9" ry="18" fill="none" stroke="white" strokeWidth="1.4" opacity="0.8" />

      {/* Continent blob (Asia-like, in pink) */}
      <path
        d="M50,37 C54,34 61,36 64,42 C66,46 63,51 59,52
           C61,55 58,59 54,57 C51,59 47,56 45,53
           C42,49 43,44 46,41 C47,39 48,38 50,37Z"
        fill={PINK}
        opacity="1"
      />

      {/* Base platform */}
      <rect x="2"  y="68" width="102" height="4" fill={BLUE} />
      <rect x="0"  y="72" width="106" height="5" fill={BLUE} />

      {/* ── TTF TEXT ──────────────────────────────── */}
      <text
        x="113"
        y="65"
        fontFamily="'Arial Black', 'Impact', Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="61"
        fill={PINK}
        fontStyle="italic"
      >
        TTF
      </text>

      {/* ── TECHNOLOGIES ─────────────────────────── */}
      <text
        x="114"
        y="79"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="13"
        fill={PINK}
        letterSpacing="3.8"
      >
        TECHNOLOGIES
      </text>

      {/* ── TAGLINE (optional) ───────────────────── */}
      {showTagline && (
        <>
          {/* Divider line */}
          <line x1="0" y1="85" x2="268" y2="85" stroke={BLUE} strokeWidth="0.8" />
          {/* Tagline text */}
          <text
            x="1"
            y="94"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="400"
            fontSize="10.5"
            fill={BLUE}
            letterSpacing="0.4"
            fontStyle="italic"
          >
            Technology.Consulting.Solutions
          </text>
        </>
      )}
    </svg>
  );
}