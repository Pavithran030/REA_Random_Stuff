import React, { useId } from 'react';

export const ECOSYSTEM_BADGES = [
  { id: 'stratum', name: 'Stratum Core', glyph: 'strata' },
  { id: 'helios', name: 'Helios Compute', glyph: 'orbit' },
  { id: 'tessera', name: 'Tessera Mesh', glyph: 'lattice' },
  { id: 'kinetix', name: 'Kinetix Grid', glyph: 'cube' },
  { id: 'meridian', name: 'Meridian IO', glyph: 'wave' },
  { id: 'cairn', name: 'Cairn Vault', glyph: 'diamond' },
  { id: 'vectoris', name: 'Vectoris Lab', glyph: 'chevron' },
  { id: 'prism', name: 'Prism Shader', glyph: 'prism' },
];

const GLYPH_KEYS = ['orbit', 'cube', 'chevron', 'diamond', 'strata', 'lattice', 'wave', 'prism'];

function resolveGlyphKey(badge) {
  const explicit = badge?.glyph || badge?.kind;
  if (explicit && GLYPH_KEYS.includes(explicit)) return explicit;

  const seed = String(badge?.id || badge?.name || badge?.label || badge?.alt || 'orbit').toLowerCase();
  for (const key of GLYPH_KEYS) {
    if (seed.includes(key)) return key;
  }

  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return GLYPH_KEYS[hash % GLYPH_KEYS.length];
}

function renderGlyph20(key) {
  switch (key) {
    case 'cube':
      return (
        <>
          <polygon
            points="10,2.2 17,6.2 17,13.8 10,17.8 3,13.8 3,6.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M3 6.2L10 10L17 6.2M10 10V17.8" stroke="currentColor" strokeWidth="1.3" />
        </>
      );
    case 'chevron':
      return (
        <>
          <path
            d="M4.5 5.5L10 11L15.5 5.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 11L10 16.5L15.5 11"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'diamond':
      return (
        <>
          <polygon
            points="10,2.5 17.5,10 10,17.5 2.5,10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon points="10,6.5 13.5,10 10,13.5 6.5,10" fill="currentColor" />
        </>
      );
    case 'strata':
      return (
        <>
          <path
            d="M3 6.5L10 3L17 6.5L10 10L3 6.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M3 10.5L10 14L17 10.5"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 14L10 17.5L17 14"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'lattice':
      return (
        <>
          <rect x="3.5" y="3.5" width="5" height="5" rx="1" fill="currentColor" />
          <rect x="11.5" y="3.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="3.5" y="11.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="11.5" y="11.5" width="5" height="5" rx="1" fill="currentColor" fillOpacity="0.65" />
        </>
      );
    case 'wave':
      return (
        <>
          <path
            d="M2.5 10C4.5 5.5 7 5.5 10 10C13 14.5 15.5 14.5 17.5 10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="5.5" cy="14" r="1.4" fill="currentColor" fillOpacity="0.65" />
          <circle cx="14.5" cy="6" r="1.4" fill="currentColor" fillOpacity="0.65" />
        </>
      );
    case 'prism':
      return (
        <>
          <polygon
            points="10,2.5 17.2,15.5 2.8,15.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M10 2.5V15.5M6.4 9.5H13.6" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
        </>
      );
    case 'orbit':
    default:
      return (
        <>
          <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="10"
            cy="10"
            rx="7"
            ry="2.8"
            transform="rotate(-28 10 10)"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <circle cx="10" cy="10" r="1.9" fill="currentColor" />
        </>
      );
  }
}

function renderStackEmblem24(key) {
  switch (key) {
    case 'cube':
      return (
        <>
          <polygon
            points="12,2.5 20.5,7.4 20.5,16.6 12,21.5 3.5,16.6 3.5,7.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M3.5 7.4L12 12L20.5 7.4M12 12V21.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </>
      );
    case 'chevron':
      return (
        <>
          <path
            d="M4.5 6.5L12 13.5L19.5 6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 12.5L12 19.5L19.5 12.5"
            stroke="currentColor"
            strokeOpacity="0.58"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'diamond':
      return (
        <>
          <polygon
            points="12,2.5 21.5,12 12,21.5 2.5,12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="12,7 17,12 12,17 7,12" fill="currentColor" fillOpacity="0.85" />
        </>
      );
    case 'strata':
      return (
        <>
          <polygon points="12,3 21,7.5 12,12 3,7.5" fill="currentColor" fillOpacity="0.9" />
          <path
            d="M3 12L12 16.5L21 12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 16.5L12 21L21 16.5"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'lattice':
      return (
        <>
          <circle cx="7" cy="7" r="2.6" fill="currentColor" />
          <circle cx="17" cy="7" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="17" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="17" r="2.6" fill="currentColor" fillOpacity="0.7" />
          <path d="M9.6 7H14.4M7 9.6V14.4M17 9.6V14.4M9.6 17H14.4" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.3" />
        </>
      );
    case 'wave':
      return (
        <>
          <path
            d="M3 12C5.4 6.5 8.6 6.5 12 12C15.4 17.5 18.6 17.5 21 12"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M3 16.5C5.4 12.5 8.6 12.5 12 16.5C15.4 20.5 18.6 20.5 21 16.5"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      );
    case 'prism':
      return (
        <>
          <polygon
            points="12,3 21,19 3,19"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="12,8.5 16.5,16.5 7.5,16.5" fill="currentColor" fillOpacity="0.75" />
        </>
      );
    case 'orbit':
    default:
      return (
        <>
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(-32 12 12)"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2.4" fill="currentColor" />
        </>
      );
  }
}

export function BrandLogo({ className = 'logo-svg', height = 31 }) {
  const width = Math.round((height * 120) / 31);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 31"
      width={width}
      height={height}
      fill="none"
      className={className}
      role="img"
      aria-label="vireo"
    >
      {/* Multi-facet geometric prism emblem strictly inside x: 0..36 */}
      <g>
        <path d="M22.5 3L10.5 10L16.5 15.5L22.5 11V3Z" fill="#717D7A" />
        <path d="M22.5 3L34.5 10L28.5 15.5L22.5 11V3Z" fill="#CEF79F" />
        <path d="M10.5 10V21L22.5 28V21.5L16.5 15.5L10.5 10Z" fill="#E7E8E1" fillOpacity="0.92" />
        <path d="M34.5 10V21L22.5 28V21.5L28.5 15.5L34.5 10Z" fill="#CEF79F" fillOpacity="0.56" />
        <path d="M22.5 12.2L26.7 15.5L22.5 19.8L18.3 15.5L22.5 12.2Z" fill="#CEF79F" />
      </g>
      <text
        x="48.5"
        y="23.5"
        fill="#F0EBE1"
        fontFamily="var(--font-sans)"
        fontSize="23.5"
        fontWeight="600"
        letterSpacing="-0.03em"
      >
        vireo
      </text>
    </svg>
  );
}

export function EcosystemBadge({ badge, className = '' }) {
  const label = badge?.name ?? badge?.label ?? badge?.alt ?? '';
  const glyphKey = resolveGlyphKey(badge);

  return (
    <span
      className={className ? `ecosystem-badge ${className}` : 'ecosystem-badge'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '9px',
        color: 'rgba(240, 235, 225, 0.78)',
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(12px, 1.05vw, 14px)',
        fontWeight: 500,
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        {renderGlyph20(glyphKey)}
      </svg>
      <span>{label}</span>
    </span>
  );
}

export function StackBadge({ badge, className = '' }) {
  const label = badge?.name ?? badge?.label ?? badge?.alt ?? '';
  const glyphKey = resolveGlyphKey(badge);

  return (
    <span
      className={className ? `stack-badge ${className}` : 'stack-badge'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        color: 'rgba(240, 235, 225, 0.8)',
        fontFamily: 'var(--font-manrope)',
        fontSize: 'clamp(17px, 1.7vw, 24px)',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {renderStackEmblem24(glyphKey)}
      </svg>
      <span>{label}</span>
    </span>
  );
}

function renderMenuArtwork(id) {
  switch (id) {
    case 'architecture':
      return (
        <>
          <path
            d="M23 11.5L32.5 17L23 22.5L13.5 17L23 11.5Z"
            fill="#CEF79F"
            fillOpacity="0.92"
          />
          <path
            d="M14 23L23 28.2L32 23"
            stroke="#E7E8E1"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 28L23 33.2L32 28"
            stroke="#E7E8E1"
            strokeOpacity="0.58"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'ecosystem':
      return (
        <>
          <circle cx="23" cy="23" r="3.4" fill="#CEF79F" />
          <circle cx="23" cy="12.5" r="2.3" stroke="#E7E8E1" strokeWidth="1.6" />
          <circle cx="13.8" cy="28.5" r="2.3" stroke="#E7E8E1" strokeWidth="1.6" />
          <circle cx="32.2" cy="28.5" r="2.3" stroke="#E7E8E1" strokeWidth="1.6" />
          <path
            d="M23 14.8V19.6M15.8 27.3L20.1 24.8M30.2 27.3L25.9 24.8"
            stroke="#CEF79F"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      );
    case 'domains':
      return (
        <>
          <rect x="13" y="13" width="8.5" height="8.5" rx="2.2" fill="#CEF79F" />
          <rect x="24.5" y="13" width="8.5" height="8.5" rx="2.2" stroke="#E7E8E1" strokeWidth="1.6" />
          <rect x="13" y="24.5" width="8.5" height="8.5" rx="2.2" stroke="#E7E8E1" strokeWidth="1.6" />
          <rect
            x="24.5"
            y="24.5"
            width="8.5"
            height="8.5"
            rx="2.2"
            fill="#E7E8E1"
            fillOpacity="0.22"
            stroke="#CEF79F"
            strokeWidth="1.4"
          />
        </>
      );
    case 'labs':
      return (
        <>
          <circle
            cx="23"
            cy="23"
            r="10.5"
            stroke="#E7E8E1"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <polygon
            points="23,13.5 30.5,23 23,32.5 15.5,23"
            stroke="#E7E8E1"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon points="23,17.8 26.8,23 23,28.2 19.2,23" fill="#CEF79F" />
        </>
      );
    case 'about':
      return (
        <>
          <circle cx="23" cy="23" r="9.8" stroke="#E7E8E1" strokeWidth="1.6" />
          <path
            d="M15.8 27.5C18.4 20.5 24.2 16 31.8 15.5"
            stroke="#CEF79F"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="23" cy="23" r="2.4" fill="#CEF79F" />
        </>
      );
    case 'resources':
      return (
        <>
          <rect x="14" y="13" width="18" height="20" rx="3" stroke="#E7E8E1" strokeWidth="1.6" />
          <path d="M18 19H28" stroke="#CEF79F" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18 23.5H28" stroke="#E7E8E1" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 28H24" stroke="#E7E8E1" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    default:
      return (
        <>
          <polygon
            points="23,12.5 26,20 33.5,23 26,26 23,33.5 20,26 12.5,23 20,20"
            fill="#CEF79F"
          />
          <circle cx="23" cy="23" r="2.3" fill="#253936" />
        </>
      );
  }
}

export function MenuCategoryIcon({ id, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const fillGradId = `mci-bg-${uid}`;
  const strokeGradId = `mci-ring-${uid}`;

  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 46 46"
      fill="none"
      className={className}
      style={{ width: '100%', height: '100%', maxWidth: '46px', maxHeight: '46px', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fillGradId} x1="6" y1="4" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2E4743" />
          <stop offset="100%" stopColor="#253936" />
        </linearGradient>
        <linearGradient id={strokeGradId} x1="4" y1="4" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CEF79F" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E7E8E1" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <circle cx="23" cy="23" r="22" fill={`url(#${fillGradId})`} stroke={`url(#${strokeGradId})`} strokeWidth="1.2" />
      {renderMenuArtwork(id)}
    </svg>
  );
}
