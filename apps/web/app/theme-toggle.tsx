'use client';

import { useRouter } from 'next/navigation';
import type { PublicLocale, PublicTheme } from './public-locale';
import { publicCopy } from './public-copy';

export function ThemeToggle({ locale, theme }: { locale: PublicLocale; theme: PublicTheme }) {
  const router = useRouter();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const t = publicCopy[locale].theme;

  function toggleTheme() {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `civicwatch-theme=${nextTheme}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    router.refresh();
  }

  return (
    <button
      aria-label={`${t.switchTo}: ${t[nextTheme]}`}
      aria-pressed={theme === 'dark'}
      className="public-theme-toggle"
      onClick={toggleTheme}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M8.2 10.2a3.8 3.8 0 1 1 7.6 0c0 1.4-.7 2.2-1.5 3.1-.5.5-.8 1.1-.8 1.7h-3c0-.6-.3-1.2-.8-1.7-.8-.9-1.5-1.7-1.5-3.1Z" />
        <path d="M10 17h4m-3.3 2h2.6M12 2v1.5M4.9 4.9 6 6m12-1.1L17 6M3 11h1.5m15 0H21" />
      </svg>
      <span>{t[nextTheme]}</span>
    </button>
  );
}
