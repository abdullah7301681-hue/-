import { Palette } from 'lucide-react';
import { THEME_OPTIONS, type ThemeId } from '../utils/theme';

interface ThemeSwitcherProps {
  currentTheme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  compact?: boolean;
}

export function ThemeSwitcher({
  currentTheme,
  onChangeTheme,
  compact = false,
}: ThemeSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="اختيار مظهر الموقع"
      className={`items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 ${
        compact
          ? 'grid w-full grid-cols-3'
          : 'grid w-full grid-cols-3 sm:inline-flex sm:w-auto sm:flex-wrap'
      }`}
    >
      {!compact && (
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 text-xs font-medium text-[var(--text-muted)] whitespace-nowrap shrink-0">
          <Palette className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          <span>المظهر</span>
        </span>
      )}

      {THEME_OPTIONS.map((option) => {
        const isActive = currentTheme === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChangeTheme(option.id)}
            aria-pressed={isActive}
            aria-label={`تفعيل ثيم ${option.label}`}
            className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] ${
              isActive
                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--btn-secondary-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-3 w-3 shrink-0 overflow-hidden rounded-full border border-black/20"
            >
              <span className="h-full w-1/2" style={{ backgroundColor: option.swatchPrimary }} />
              <span className="h-full w-1/2" style={{ backgroundColor: option.swatchAccent }} />
            </span>
            {compact ? (
              <span>{option.shortLabel}</span>
            ) : (
              <>
                <span className="sm:hidden">{option.shortLabel}</span>
                <span className="hidden sm:inline">{option.label}</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
