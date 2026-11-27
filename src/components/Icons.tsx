import type { ReactNode } from "react";

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/**
 * Bauhaus Geometric Tangram Fox Emblem
 * Constructed strictly from circles, triangles, squares, and primary pigments.
 */
export function Fox({ size = 40 }: { size?: number }) {
  return (
    <svg className="fox" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" fill="#F4F1EA" stroke="#121212" strokeWidth="3.5" />
      <rect x="2" y="2" width="30" height="30" fill="#1A4B9C" stroke="#121212" strokeWidth="2.5" />
      <circle cx="47" cy="17" r="10" fill="#F2B705" stroke="#121212" strokeWidth="2.5" />
      <polygon points="10,28 20,8 30,28" fill="#D92B2B" stroke="#121212" strokeWidth="2.5" />
      <polygon points="34,28 44,8 54,28" fill="#D92B2B" stroke="#121212" strokeWidth="2.5" />
      <polygon points="10,28 54,28 32,56" fill="#F2B705" stroke="#121212" strokeWidth="2.8" />
      <polygon points="22,28 42,28 32,46" fill="#FFFFFF" stroke="#121212" strokeWidth="2" />
      <circle cx="25" cy="34" r="2.4" fill="#121212" />
      <circle cx="39" cy="34" r="2.4" fill="#121212" />
      <rect x="29.5" y="49" width="5" height="5" fill="#121212" />
    </svg>
  );
}

/**
 * Kandinsky / Moholy-Nagy Constructivist Geometric Mural for Hero Header
 */
export function BauhausComposition() {
  return (
    <svg className="bauhaus-art" viewBox="0 0 280 180" width="280" height="180" aria-hidden="true">
      <rect x="0" y="0" width="280" height="180" fill="#121212" />
      {/* Subtle architectural grid lines */}
      <line x1="70" y1="0" x2="70" y2="180" stroke="#2D2D2D" strokeWidth="1.5" />
      <line x1="140" y1="0" x2="140" y2="180" stroke="#2D2D2D" strokeWidth="1.5" />
      <line x1="210" y1="0" x2="210" y2="180" stroke="#2D2D2D" strokeWidth="1.5" />
      <line x1="0" y1="60" x2="280" y2="60" stroke="#2D2D2D" strokeWidth="1.5" />
      <line x1="0" y1="120" x2="280" y2="120" stroke="#2D2D2D" strokeWidth="1.5" />

      {/* Blue Square Plane */}
      <rect x="18" y="18" width="84" height="84" fill="#1A4B9C" stroke="#F4F1EA" strokeWidth="2.5" />
      {/* Quarter Arc inside Square */}
      <path d="M 18 102 A 84 84 0 0 1 102 18 L 102 102 Z" fill="#F4F1EA" />
      <circle cx="60" cy="60" r="16" fill="#D92B2B" />

      {/* Large Bauhaus Yellow Circle */}
      <circle cx="188" cy="74" r="48" fill="#F2B705" stroke="#121212" strokeWidth="3" />
      <circle cx="188" cy="74" r="18" fill="#121212" />

      {/* Constructivist Red Triangle */}
      <polygon points="88,164 142,66 196,164" fill="#D92B2B" stroke="#F4F1EA" strokeWidth="2.5" />

      {/* Diagonal Drafting Beam */}
      <line x1="16" y1="158" x2="262" y2="24" stroke="#F4F1EA" strokeWidth="3" />

      {/* Mathematical Modulo Accent Bars */}
      <rect x="218" y="130" width="44" height="12" fill="#F4F1EA" />
      <rect x="218" y="148" width="28" height="12" fill="#1A4B9C" />
      <rect x="18" y="122" width="46" height="40" fill="#F2B705" />
      <circle cx="41" cy="142" r="9" fill="#121212" />
    </svg>
  );
}

export const HomeIcon = () => (
  <Svg>
    <polygon points="12,3 21,11 21,21 3,21 3,11" />
    <rect x="9" y="13" width="6" height="8" />
  </Svg>
);

export const BookIcon = () => (
  <Svg>
    <rect x="4" y="4" width="16" height="16" />
    <line x1="12" y1="4" x2="12" y2="20" />
    <line x1="7" y1="9" x2="10" y2="9" />
    <line x1="14" y1="9" x2="17" y2="9" />
  </Svg>
);

export const PencilIcon = () => (
  <Svg>
    <polygon points="15,4 20,9 9,20 4,20 4,15" />
    <line x1="12" y1="7" x2="17" y2="12" />
  </Svg>
);

export const AlertIcon = () => (
  <Svg>
    <polygon points="12,3 22,20 2,20" />
    <line x1="12" y1="10" x2="12" y2="14" />
    <rect x="11.2" y="16.5" width="1.6" height="1.6" fill="currentColor" stroke="none" />
  </Svg>
);

export const ListIcon = () => (
  <Svg>
    <rect x="3" y="5" width="3" height="3" fill="currentColor" stroke="none" />
    <rect x="3" y="10.5" width="3" height="3" fill="currentColor" stroke="none" />
    <rect x="3" y="16" width="3" height="3" fill="currentColor" stroke="none" />
    <line x1="9" y1="6.5" x2="21" y2="6.5" />
    <line x1="9" y1="12" x2="21" y2="12" />
    <line x1="9" y1="17.5" x2="21" y2="17.5" />
  </Svg>
);

export const BulbIcon = () => (
  <Svg>
    <circle cx="12" cy="10" r="6" />
    <line x1="9" y1="19" x2="15" y2="19" />
    <line x1="10" y1="21.5" x2="14" y2="21.5" />
  </Svg>
);

export const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="8.5" />
    <polyline points="12,7 12,12.5 16,15" />
  </Svg>
);

export const SearchIcon = () => (
  <Svg>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <line x1="15.5" y1="15.5" x2="21" y2="21" />
  </Svg>
);
