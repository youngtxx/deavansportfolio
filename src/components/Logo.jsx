import { useId } from 'react';

/**
 * YT monogram: a Y and a T drawn as strokes in a gold gradient, joined
 * at the top, inside a thin ring. Used in the header, footer and hero.
 */
export default function Logo({ size = 40, ring = true, title = 'YT logo' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={title} focusable="false">
      <defs>
        <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="110" y2="110">
          <stop offset="0" stopColor="#b1861f" />
          <stop offset="0.5" stopColor="#f1d78c" />
          <stop offset="1" stopColor="#d4af37" />
        </linearGradient>
      </defs>
      {ring && <circle cx="60" cy="60" r="56" fill="none" stroke={`url(#g${id})`} strokeWidth="2.5" />}
      <g fill="none" stroke={`url(#g${id})`} strokeWidth="12" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M22 34 L41 63 L60 34" />
<path d="M41 63 V94" />
<path d="M66 34 H102" />
<path d="M84 34 V94" />
      </g>
    </svg>
  );
}