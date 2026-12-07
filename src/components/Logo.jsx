'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** "N" mark on a jade tile (same drawing as public/brand/necroiptv-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nc-logo__mark">
      <rect width="64" height="64" rx="14" fill="#1d7d5e" />
      <path d="M19 47V17l26 30V17" fill="none" stroke="#ffffff" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="14" r="5" fill="#f08a6b" />
    </svg>
  );
}

/** Necro IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nc-logo" aria-label="Necro IPTV home" onClick={onClick}>
      <LogoMark />
      <span className="nc-logo__text">
        <span className="nc-logo__name">Necro</span>
        <span className="nc-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
