import { useState } from 'react';
import { CENTER_INFO } from '../data/centerInfo';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showSubtitle?: boolean;
}

export function BrandLogo({
  size = 'md',
  showWordmark = true,
  showSubtitle = false,
}: BrandLogoProps) {
  const [logoError, setLogoError] = useState(false);

  const iconDimension =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  const textClass =
    size === 'sm'
      ? 'text-sm sm:text-base font-extrabold'
      : size === 'lg'
        ? 'text-xl font-extrabold'
        : 'text-lg font-extrabold';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {!logoError ? (
        <span
          className={`relative inline-flex ${iconDimension} shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[#141414] shadow-sm`}
        >
          <img
            src={MEDIA_ASSETS.officialLogo}
            alt="شعار مركز الشرق للإكترونيات"
            onError={() => setLogoError(true)}
            className="h-full w-full scale-[1.08] object-cover"
          />
        </span>
      ) : (
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconDimension} shrink-0`}
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="20.5"
            fill="var(--bg-surface)"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
          />
          <rect
            x="14.5"
            y="9.5"
            width="15"
            height="25"
            rx="3"
            stroke="var(--accent-primary)"
            strokeWidth="1.8"
          />
          <circle cx="22" cy="30.5" r="1.4" fill="var(--accent-primary)" />
        </svg>
      )}

      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span
            className={`${textClass} font-[var(--font-display)] tracking-tight text-[var(--text-primary)]`}
          >
            {CENTER_INFO.brandName}
          </span>
          {showSubtitle && (
            <span className="text-[11px] font-medium text-[var(--text-muted)]">
              لصيانة وبرمجة الهواتف الذكية
            </span>
          )}
        </span>
      )}
    </span>
  );
}
