import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { siteConfig } from '@/lib/siteConfig';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['800'], display: 'swap' });

// Papa Yes Shop mark: papaya half with a heart-shaped seed cavity, on a forest-green rounded square.
export function BrandIcon({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#0E3B2E" />
      <path d="M32 9c-10.5 0-17 11-17 24.5C15 46 22.6 55 32 55s17-9 17-21.5C49 20 42.5 9 32 9z" fill="#FF8A3D" />
      <path d="M32 15c-7.6 0-12 8.6-12 18.8C20 43.5 25.4 50 32 50s12-6.5 12-16.2C44 23.6 39.6 15 32 15z" fill="#FFC79E" />
      <path d="M32 42.5c-5.2-3.4-7.9-6.3-7.9-9.5a4.3 4.3 0 0 1 7.9-2.3 4.3 4.3 0 0 1 7.9 2.3c0 3.2-2.7 6.1-7.9 9.5z" fill="#0E3B2E" />
      <path d="M33 9.5c1-3 3.4-4.8 6.5-5" fill="none" stroke="#6FCF97" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// variant "dark" = on green (white "Papa Yes" + papaya "Shop"); "light" = on white/paper (all green)
export default function Logo({ size = 'md', variant = 'dark' }: { size?: 'sm' | 'md' | 'lg'; variant?: 'dark' | 'light' }) {
  const fontSize = size === 'lg' ? 28 : size === 'sm' ? 18 : 22;
  const icon = size === 'lg' ? 40 : size === 'sm' ? 26 : 32;
  const first = variant === 'dark' ? '#FFFFFF' : '#0E3B2E';
  const second = variant === 'dark' ? '#FF8A3D' : '#0E3B2E';
  return (
    <Link href="/" aria-label={`${siteConfig.brandName} home`} className="inline-flex items-center gap-2 flex-shrink-0">
      <BrandIcon size={icon} />
      <span className={jakarta.className} style={{ fontWeight: 800, fontSize, letterSpacing: '-0.02em', lineHeight: 1 }}>
        <span style={{ color: first }}>Papa Yes</span> <span style={{ color: second }}>Shop</span>
      </span>
    </Link>
  );
}
