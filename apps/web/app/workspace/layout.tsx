import Link from 'next/link';
import type { ReactNode } from 'react';
import { WorkspaceNavigation } from './workspace-navigation';
import { LanguageSwitcher } from '../language-switcher';
import { getPublicCopy } from '../public-copy';
import { getPublicLocale, getPublicTheme } from '../public-locale';
import { ThemeToggle } from '../theme-toggle';

export default async function WorkspaceLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getPublicLocale();
  const theme = await getPublicTheme();
  const t = getPublicCopy(locale).workspace;
  const common = getPublicCopy(locale);

  return (
    <div className="workspace-app task-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/" aria-label={common.homeLabel}>
          <span className="workspace-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="16.5" />
              <path d="m25.8 12.5-4.2 10.1-10.1 4.9 4.1-10.4 10.2-4.6Z" />
              <path d="m17 23 4.6-4.4" />
            </svg>
          </span>
          <span>
            <strong>CivicWatch</strong>
            <small>{t.brandSmall}</small>
          </span>
        </Link>
        <div className="workspace-side-label">{t.sideLabel}</div>
        <WorkspaceNavigation locale={locale} />
        <Link className="workspace-home-link" href="/">
          ← {t.backHome}
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <span className="workspace-top-kicker">{t.kicker}</span>
            <strong>{t.title}</strong>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
        <footer className="workspace-footer">
          <span>{t.footer}</span>
          <div className="public-preference-controls">
            <LanguageSwitcher locale={locale} />
            <ThemeToggle locale={locale} theme={theme} />
          </div>
        </footer>
      </div>
    </div>
  );
}
