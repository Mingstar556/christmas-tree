import React from 'react';

export function GiftLid({ width = 216, height = 74 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 216 74" fill="none" aria-hidden="true">
      {/* Sculpted bow loops */}
      <path
        d="M108 32 C94 8, 56 6, 56 24 C56 36, 86 35, 108 32 Z"
        fill="#E6B85C"
      />
      <path
        d="M108 32 C96 16, 68 15, 68 24 C68 31, 88 32, 108 32 Z"
        fill="#C9963B"
      />
      <path
        d="M108 32 C122 8, 160 6, 160 24 C160 36, 130 35, 108 32 Z"
        fill="#E6B85C"
      />
      <path
        d="M108 32 C120 16, 148 15, 148 24 C148 31, 128 32, 108 32 Z"
        fill="#C9963B"
      />
      {/* Ribbon tails */}
      <path d="M100 32 L78 52 L90 52 L106 36 Z" fill="#D4A346" />
      <path d="M116 32 L138 52 L126 52 L110 36 Z" fill="#D4A346" />
      {/* Bow knot */}
      <rect x="97" y="23" width="22" height="14" rx="5" fill="#F2CB74" />
      {/* Lid base */}
      <rect x="6" y="34" width="204" height="38" rx="6" fill="#C92E33" />
      <rect x="6" y="64" width="204" height="8" rx="2" fill="#9E1F24" />
      {/* Vertical gold ribbon on lid */}
      <rect x="92" y="34" width="32" height="38" fill="#E6B85C" />
      <rect x="92" y="64" width="32" height="8" fill="#C9963B" />
    </svg>
  );
}

export function GiftBody({ width = 192, height = 148 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 192 148" fill="none" aria-hidden="true">
      {/* Dark box interior rim visible when lid opens */}
      <rect x="6" y="0" width="180" height="16" rx="3" fill="#4A1014" />
      {/* Main crimson body */}
      <rect x="2" y="8" width="188" height="138" rx="6" fill="#B8252A" />
      {/* Subtle right-side flat plane for box depth */}
      <path d="M136 8 H184 Q190 8 190 14 V140 Q190 146 184 146 H136 Z" fill="#A01E23" />
      {/* Top lip shade under lid */}
      <rect x="2" y="8" width="188" height="12" fill="#8C1A1E" />
      {/* Horizontal gold band */}
      <rect x="2" y="68" width="188" height="22" fill="#E6B85C" />
      <rect x="136" y="68" width="54" height="22" fill="#CF9F42" />
      {/* Vertical gold band */}
      <rect x="80" y="8" width="32" height="138" fill="#E6B85C" />
      <rect x="80" y="8" width="32" height="12" fill="#C49238" />
    </svg>
  );
}

const LIGHTS = [
  { cx: 120, cy: 108, fill: '#FFD875', cls: 'light-a' },
  { cx: 146, cy: 120, fill: '#FF6B6B', cls: 'light-b' },
  { cx: 106, cy: 142, fill: '#7CE0C3', cls: 'light-c' },
  { cx: 132, cy: 152, fill: '#FFD875', cls: 'light-a' },
  { cx: 162, cy: 160, fill: '#F7F3EA', cls: 'light-b' },
  { cx: 88, cy: 184, fill: '#FF6B6B', cls: 'light-c' },
  { cx: 118, cy: 194, fill: '#FFD875', cls: 'light-b' },
  { cx: 148, cy: 196, fill: '#7CE0C3', cls: 'light-a' },
  { cx: 176, cy: 204, fill: '#FFD875', cls: 'light-c' },
  { cx: 74, cy: 230, fill: '#F7F3EA', cls: 'light-a' },
  { cx: 106, cy: 240, fill: '#FF6B6B', cls: 'light-b' },
  { cx: 140, cy: 244, fill: '#FFD875', cls: 'light-c' },
  { cx: 172, cy: 238, fill: '#7CE0C3', cls: 'light-b' },
  { cx: 198, cy: 248, fill: '#FF6B6B', cls: 'light-a' },
];

const BAUBLES = [
  { cx: 138, cy: 102, r: 6.5, fill: '#C92E33' },
  { cx: 112, cy: 126, r: 6, fill: '#E6B85C' },
  { cx: 154, cy: 144, r: 7, fill: '#F7F3EA' },
  { cx: 96, cy: 168, r: 7.5, fill: '#E6B85C' },
  { cx: 138, cy: 178, r: 8, fill: '#C92E33' },
  { cx: 166, cy: 184, r: 6.5, fill: '#F7F3EA' },
  { cx: 86, cy: 214, r: 8, fill: '#C92E33' },
  { cx: 126, cy: 222, r: 8.5, fill: '#E6B85C' },
  { cx: 160, cy: 220, r: 7.5, fill: '#C92E33' },
  { cx: 186, cy: 228, r: 7, fill: '#F7F3EA' },
];

export function ChristmasTree({ width = 264, height = 310 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 264 310" fill="none" aria-hidden="true">
      {/* Trunk */}
      <rect x="112" y="256" width="40" height="52" rx="4" fill="#5A3924" />
      <rect x="132" y="256" width="20" height="52" rx="2" fill="#462B1A" />

      {/* Tier 4 (bottom) */}
      <path d="M132 162 L242 260 L22 260 Z" fill="#184C39" />
      <path d="M132 162 L242 260 L132 260 Z" fill="#133D2E" />

      {/* Tier 3 */}
      <path d="M132 120 L218 214 L46 214 Z" fill="#1E5B44" />
      <path d="M132 120 L218 214 L132 214 Z" fill="#174A37" />

      {/* Tier 2 */}
      <path d="M132 82 L194 166 L70 166 Z" fill="#256E52" />
      <path d="M132 82 L194 166 L132 166 Z" fill="#1C5942" />

      {/* Tier 1 (top) */}
      <path d="M132 48 L172 118 L92 118 Z" fill="#2E8261" />
      <path d="M132 48 L172 118 L132 118 Z" fill="#246B4F" />

      {/* Garland swags */}
      <path
        d="M99 108 Q132 122 163 108"
        stroke="#E6B85C"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M82 150 Q132 170 182 150"
        stroke="#E6B85C"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M62 196 Q132 222 202 196"
        stroke="#E6B85C"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M44 242 Q132 268 220 242"
        stroke="#E6B85C"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Baubles */}
      {BAUBLES.map((b, i) => (
        <g key={`b-${i}`}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} />
          <circle cx={b.cx - b.r * 0.28} cy={b.cy - b.r * 0.28} r={b.r * 0.25} fill="#FFFFFF" opacity="0.45" />
        </g>
      ))}

      {/* Twinkling fairy lights */}
      {LIGHTS.map((l, i) => (
        <g key={`l-${i}`} className={l.cls}>
          <circle cx={l.cx} cy={l.cy} r="7.5" fill={l.fill} opacity="0.22" />
          <circle cx={l.cx} cy={l.cy} r="3.6" fill={l.fill} />
        </g>
      ))}

      {/* Golden star topper */}
      <g className="light-c">
        <circle cx="132" cy="34" r="24" fill="#E6B85C" opacity="0.18" />
        <path
          d="M132 8 L139.5 25.5 L158.5 27.2 L144.2 39.8 L148.4 58.2 L132 48.5 L115.6 58.2 L119.8 39.8 L105.5 27.2 L124.5 25.5 Z"
          fill="#F2CB74"
        />
        <path
          d="M132 8 L139.5 25.5 L158.5 27.2 L144.2 39.8 L148.4 58.2 L132 48.5 Z"
          fill="#E0AE4C"
        />
      </g>
    </svg>
  );
}

export function SantaSleigh({ width = 188, height = 74 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 188 74" fill="none" aria-hidden="true">
      {/* Reins */}
      <path d="M62 42 Q96 52 126 36" stroke="#E6B85C" strokeWidth="1.8" strokeLinecap="round" />
      {/* Sleigh runners */}
      <path
        d="M10 60 L58 60 Q72 60 72 48"
        stroke="#E6B85C"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M22 52 L22 60 M52 52 L52 60" stroke="#E6B85C" strokeWidth="2.4" />
      {/* Sleigh body */}
      <path
        d="M12 36 L60 36 Q66 52 56 54 L16 54 Q6 52 12 36 Z"
        fill="#C92E33"
      />
      <path d="M12 36 L60 36" stroke="#E6B85C" strokeWidth="2.5" strokeLinecap="round" />
      {/* Gift sack */}
      <circle cx="24" cy="30" r="10" fill="#8C5A34" />
      <rect x="20" y="19" width="8" height="4" rx="2" fill="#E6B85C" />
      {/* Santa */}
      <circle cx="44" cy="24" r="6.5" fill="#F2D1B8" />
      <circle cx="45" cy="29" r="5" fill="#F7F3EA" />
      <path d="M36 22 L45 10 L51 22 Z" fill="#C92E33" />
      <rect x="36" y="20" width="15" height="3.5" rx="1.7" fill="#F7F3EA" />
      <circle cx="45" cy="9" r="2.8" fill="#F7F3EA" />
      <rect x="37" y="30" width="14" height="8" rx="4" fill="#C92E33" />
      {/* Reindeer */}
      <g transform="translate(118, 22)">
        {/* Body */}
        <ellipse cx="22" cy="20" rx="16" ry="8" fill="#8C5A34" />
        {/* Legs */}
        <path d="M10 26 L6 38 M16 26 L18 39 M28 26 L26 38 M34 26 L42 36" stroke="#6E4425" strokeWidth="3" strokeLinecap="round" />
        {/* Neck & head */}
        <path d="M32 18 L40 6 L50 8 L46 15 L36 22 Z" fill="#8C5A34" />
        {/* Red nose */}
        <circle cx="51" cy="9" r="2.6" fill="#E34234" />
        {/* Antlers */}
        <path d="M41 6 L38 -2 M39 2 L35 0 M44 6 L47 -3 M46 1 L50 -1" stroke="#E6B85C" strokeWidth="1.8" strokeLinecap="round" />
        {/* Tail */}
        <circle cx="5" cy="18" r="2.5" fill="#F7F3EA" />
      </g>
      {/* Trailing moon stars */}
      <circle cx="94" cy="18" r="2" fill="#E6B85C" opacity="0.8" />
      <circle cx="80" cy="26" r="1.4" fill="#F7F3EA" opacity="0.7" />
      <circle cx="106" cy="28" r="1.5" fill="#F7F3EA" opacity="0.65" />
    </svg>
  );
}

export function IconSound({ muted, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" fill="#F7F3EA" />
      {muted ? (
        <path d="M16 9L21 15M21 9L16 15" stroke="#E6B85C" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <>
          <path d="M15.5 8.5C17 10 17 14 15.5 15.5" stroke="#E6B85C" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.5 6C21.2 8.7 21.2 15.3 18.5 18" stroke="#E6B85C" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function IconReplay({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12A8 8 0 1 1 6.3 17.6"
        stroke="#F7F3EA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M4 7V12H9" stroke="#F7F3EA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
