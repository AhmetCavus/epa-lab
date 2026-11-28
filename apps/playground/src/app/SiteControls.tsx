import { useTranslation } from 'react-i18next';
import type { Theme } from './useAppearance';

export const sourceRepository = 'https://github.com/AhmetCavus/epa-lab';
export function SourceLink({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation('common');
  return (
    <a
      className={compact ? 'shell-icon-button' : 'shell-source-link'}
      href={sourceRepository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('site.source')}
      title={t('site.source')}
    >
      <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.69-.94-2.69-.94-.36-.92-.89-1.16-.89-1.16-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.72 1.21 1.87.86 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
      </svg>
      {!compact && 'GitHub'}
    </a>
  );
}
export function ThemeButton({ theme, toggleTheme }: { theme: Theme; toggleTheme: () => void }) {
  const { t } = useTranslation('common');
  const label = t(theme === 'dark' ? 'site.light' : 'site.dark');
  return (
    <button
      className="shell-icon-button"
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : (
          <path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z" />
        )}
      </svg>
    </button>
  );
}
