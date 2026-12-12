interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandLogo({ size = 'md', showWordmark = true }: BrandLogoProps) {
  const iconDimension = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textClass =
    size === 'sm'
      ? 'text-base font-bold'
      : size === 'lg'
        ? 'text-xl font-extrabold'
        : 'text-lg font-bold';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimension} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--accent-primary)"
          strokeOpacity="0.6"
          strokeWidth="1.35"
        />
        {/* Smartphone chassis */}
        <rect
          x="13.5"
          y="8.5"
          width="17"
          height="27"
          rx="3.5"
          stroke="var(--text-primary)"
          strokeWidth="1.75"
        />
        {/* Top speaker bar */}
        <line
          x1="19.5"
          y1="12"
          x2="24.5"
          y2="12"
          stroke="var(--text-muted)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Electronic circuit traces */}
        <path
          d="M13.5 16H9.5L7.5 14M13.5 28H9L7.5 29.5M30.5 16H34.5L36.5 14M30.5 28H35L36.5 29.5"
          stroke="var(--accent-text)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Internal processor core */}
        <rect
          x="18.5"
          y="18.5"
          width="7"
          height="7"
          rx="1.5"
          fill="var(--accent-soft-bg)"
          stroke="var(--accent-text)"
          strokeWidth="1.4"
        />
        <path
          d="M22 15.5V18.5M22 25.5V28.5M15.5 22H18.5M25.5 22H28.5"
          stroke="var(--accent-text)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Circuit nodes */}
        <circle cx="7.5" cy="14" r="1.45" fill="var(--accent-text)" />
        <circle cx="7.5" cy="29.5" r="1.45" fill="var(--accent-text)" />
        <circle cx="36.5" cy="14" r="1.45" fill="var(--accent-text)" />
        <circle cx="36.5" cy="29.5" r="1.45" fill="var(--accent-text)" />
      </svg>
      {showWordmark && (
        <span
          className={`${textClass} font-[var(--font-display)] tracking-tight text-[var(--text-primary)]`}
        >
          مركز الشرق
        </span>
      )}
    </span>
  );
}
