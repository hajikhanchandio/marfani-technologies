import {useId} from 'react';
import type {AccentThemeConfig} from '../context/ThemeContext';

export type BrandMarkVariant = 'standalone' | 'dark' | 'light' | 'social';
export type LogoSpecimenId = 'primary' | 'standalone' | 'favicon' | 'dark' | 'light' | 'social';

interface BrandMarkProps {
  className?: string;
  variant?: BrandMarkVariant;
}

interface PaletteStops {
  leftStart: string;
  leftEnd: string;
  coreTop: string;
  coreBottom: string;
  rightTop: string;
  rightBottom: string;
}

function getVariantStops(variant: BrandMarkVariant, theme?: AccentThemeConfig): PaletteStops {
  if (variant === 'dark') {
    return {
      leftStart: '#171526',
      leftEnd: '#322E52',
      coreTop: theme?.primary ?? '#7857FF',
      coreBottom: '#315BFF',
      rightTop: '#171526',
      rightBottom: theme?.primary ?? '#315BFF',
    };
  }
  if (variant === 'light') {
    return {
      leftStart: '#F6F2E9',
      leftEnd: '#B9A9FF',
      coreTop: '#F6F2E9',
      coreBottom: '#D0C7EA',
      rightTop: '#F6F2E9',
      rightBottom: '#8E84B8',
    };
  }
  return {
    leftStart: theme?.tertiary ?? 'var(--accent-tertiary, #B9A9FF)',
    leftEnd: theme?.primary ?? 'var(--accent-primary, #7857FF)',
    coreTop: '#F6F2E9',
    coreBottom: theme?.tertiary ?? 'var(--accent-tertiary, #B9A9FF)',
    rightTop: theme?.secondary ?? 'var(--accent-secondary, #D8FF45)',
    rightBottom: theme?.primary ?? 'var(--accent-primary, #7857FF)',
  };
}

export function BrandMark({className = 'w-9 h-9', variant = 'standalone'}: BrandMarkProps) {
  const reactId = useId().replace(/:/g, '');
  const stops = getVariantStops(variant);
  const uid = `m-${variant}-${reactId}`;

  const symbolPaths = (
    <>
      <defs>
        <linearGradient id={`${uid}-l`} x1="6" y1="10" x2="26" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops.leftStart} />
          <stop offset="100%" stopColor={stops.leftEnd} />
        </linearGradient>
        <linearGradient id={`${uid}-c`} x1="16" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops.coreTop} />
          <stop offset="100%" stopColor={stops.coreBottom} />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="40" y1="10" x2="58" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops.rightTop} />
          <stop offset="100%" stopColor={stops.rightBottom} />
        </linearGradient>
      </defs>

      {/* Folded Architectural Ribbon M Silhouette */}
      <path d="M6 54L14 10H26.5L18.5 54H6Z" fill={`url(#${uid}-l)`} />
      <path d="M14 10L32 34L44 10H54L36 47.5H27.5L14 23V10Z" fill={`url(#${uid}-c)`} />
      <path d="M44 10L58 54H45.5L37.5 24L44 10Z" fill={`url(#${uid}-r)`} />
    </>
  );

  if (variant === 'social') {
    return (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="30.5" fill="#171526" stroke="var(--accent-secondary, #D8FF45)" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="26" fill="var(--accent-primary, #7857FF)" fillOpacity="0.12" />
        <g transform="translate(11, 11) scale(0.656)">{symbolPaths}</g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {symbolPaths}
    </svg>
  );
}

export function PrimaryLogoLockup({
  className = '',
  tone = 'light',
  showSubtitle = false,
}: {
  className?: string;
  tone?: 'light' | 'dark';
  showSubtitle?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark className="w-8 h-8 shrink-0" variant={tone === 'dark' ? 'dark' : 'standalone'} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap ${
            tone === 'dark' ? 'text-[#171526]' : 'text-[#F6F2E9]'
          }`}
        >
          Marfani Technologies
        </span>
        {showSubtitle && (
          <span
            className={`font-mono text-[9px] tracking-[0.22em] mt-1 uppercase whitespace-nowrap ${
              tone === 'dark' ? 'text-[#4C476B]' : 'text-[#B9A9FF]'
            }`}
          >
            Independent AI &amp; Software
          </span>
        )}
      </div>
    </div>
  );
}

export function generateLogoSvgMarkup(variant: LogoSpecimenId, theme: AccentThemeConfig): string {
  const stops = getVariantStops(
    variant === 'primary' || variant === 'favicon' ? 'standalone' : variant,
    theme,
  );

  const defs = `<defs>
    <linearGradient id="ml" x1="6" y1="10" x2="26" y2="54" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${stops.leftStart}" />
      <stop offset="100%" stop-color="${stops.leftEnd}" />
    </linearGradient>
    <linearGradient id="mc" x1="16" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${stops.coreTop}" />
      <stop offset="100%" stop-color="${stops.coreBottom}" />
    </linearGradient>
    <linearGradient id="mr" x1="40" y1="10" x2="58" y2="54" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${stops.rightTop}" />
      <stop offset="100%" stop-color="${stops.rightBottom}" />
    </linearGradient>
  </defs>`;

  const paths = `<path d="M6 54L14 10H26.5L18.5 54H6Z" fill="url(#ml)" />
    <path d="M14 10L32 34L44 10H54L36 47.5H27.5L14 23V10Z" fill="url(#mc)" />
    <path d="M44 10L58 54H45.5L37.5 24L44 10Z" fill="url(#mr)" />`;

  if (variant === 'primary') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 64" width="310" height="64" fill="none">
  ${defs}
  <rect width="310" height="64" rx="14" fill="${theme.bgInk}" />
  <g transform="translate(14, 8) scale(0.75)">
    ${paths}
  </g>
  <text x="74" y="37" fill="#F6F2E9" font-family="Space Grotesk, Inter, system-ui, sans-serif" font-size="21" font-weight="600" letter-spacing="-0.4">Marfani Technologies</text>
</svg>`;
  }

  if (variant === 'dark') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 64" width="310" height="64" fill="none">
  ${defs}
  <rect width="310" height="64" rx="14" fill="#F6F2E9" />
  <g transform="translate(14, 8) scale(0.75)">
    ${paths}
  </g>
  <text x="74" y="37" fill="#171526" font-family="Space Grotesk, Inter, system-ui, sans-serif" font-size="21" font-weight="600" letter-spacing="-0.4">Marfani Technologies</text>
</svg>`;
  }

  if (variant === 'light') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 64" width="310" height="64" fill="none">
  ${defs}
  <rect width="310" height="64" rx="14" fill="#100E1B" />
  <g transform="translate(14, 8) scale(0.75)">
    ${paths}
  </g>
  <text x="74" y="37" fill="#F6F2E9" font-family="Space Grotesk, Inter, system-ui, sans-serif" font-size="21" font-weight="600" letter-spacing="-0.4">Marfani Technologies</text>
</svg>`;
  }

  if (variant === 'favicon') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none">
  ${defs}
  <rect width="32" height="32" rx="7" fill="${theme.bgInk}" />
  <g transform="translate(3, 3) scale(0.40625)">
    ${paths}
  </g>
</svg>`;
  }

  if (variant === 'social') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  ${defs}
  <circle cx="32" cy="32" r="30.5" fill="${theme.bgInk}" stroke="${theme.secondary}" stroke-opacity="0.45" stroke-width="1.5" />
  <circle cx="32" cy="32" r="26" fill="${theme.primary}" fill-opacity="0.14" />
  <g transform="translate(11, 11) scale(0.656)">
    ${paths}
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none">
  ${defs}
  ${paths}
</svg>`;
}
