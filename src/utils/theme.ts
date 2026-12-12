export type ThemeId = 'royal-navy-gold' | 'luxury-emerald' | 'calm-light';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  shortLabel: string;
  themeColor: string;
  swatchPrimary: string;
  swatchAccent: string;
}

export const THEME_STORAGE_KEY = 'markaz_alsharq_theme';
export const DEFAULT_THEME: ThemeId = 'royal-navy-gold';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'royal-navy-gold',
    label: 'كحلي وذهبي ملكي',
    shortLabel: 'ملكي',
    themeColor: '#060B16',
    swatchPrimary: '#0B1426',
    swatchAccent: '#D4AF37',
  },
  {
    id: 'luxury-emerald',
    label: 'زمردي فاخر',
    shortLabel: 'زمردي',
    themeColor: '#04110D',
    swatchPrimary: '#082018',
    swatchAccent: '#10B981',
  },
  {
    id: 'calm-light',
    label: 'فاتح هادئ',
    shortLabel: 'فاتح',
    themeColor: '#F6F7FA',
    swatchPrimary: '#F6F7FA',
    swatchAccent: '#142952',
  },
];

export function isValidThemeId(value: string | null | undefined): value is ThemeId {
  return THEME_OPTIONS.some((option) => option.id === value);
}

export function getSavedTheme(storage?: Pick<Storage, 'getItem'> | null): ThemeId {
  try {
    const raw = storage?.getItem(THEME_STORAGE_KEY);
    return isValidThemeId(raw) ? raw : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function saveTheme(theme: ThemeId, storage?: Pick<Storage, 'setItem'> | null): boolean {
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function getThemeColor(theme: ThemeId): string {
  return THEME_OPTIONS.find((item) => item.id === theme)?.themeColor ?? '#060B16';
}

export function applyThemeToDocument(theme: ThemeId): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.add('theme-switching');
  root.setAttribute('data-theme', theme);
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', getThemeColor(theme));
  }
  // Force style flush so all tokens snap cohesively in a single frame
  void root.offsetHeight;
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => {
      root.classList.remove('theme-switching');
    });
  } else {
    root.classList.remove('theme-switching');
  }
}
