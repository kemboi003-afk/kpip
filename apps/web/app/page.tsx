import Link from 'next/link';
import { LanguageSwitcher } from './language-switcher';
import { getPublicCopy } from './public-copy';
import { getPublicLocale, getPublicTheme } from './public-locale';
import { ThemeToggle } from './theme-toggle';

function CivicWatchMark() {
  return (
    <span className="civicwatch-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16.5" />
        <path d="m25.8 12.5-4.2 10.1-10.1 4.9 4.1-10.4 10.2-4.6Z" />
        <path d="m17 23 4.6-4.4" />
      </svg>
    </span>
  );
}

export default async function HomePage() {
  const locale = await getPublicLocale();
  const theme = await getPublicTheme();
  const t = getPublicCopy(locale).home;
  const common = getPublicCopy(locale);
  const taskPaths = [
    {
      number: '01',
      label: t.choices[0][0],
      detail: t.choices[0][1],
      href: '/workspace/help',
      tone: 'urgent',
    },
    {
      number: '02',
      label: t.choices[1][0],
      detail: t.choices[1][1],
      href: '/workspace/report',
      tone: 'report',
    },
    {
      number: '03',
      label: t.choices[2][0],
      detail: t.choices[2][1],
      href: '/workspace/learn',
      tone: 'learn',
    },
  ] as const;

  return (
    <div className="community-home task-home">
      <header className="community-header task-header">
        <Link className="community-brand" href="/" aria-label={common.homeLabel}>
          <CivicWatchMark />
          <span>
            <strong>CivicWatch</strong>
            <small>{locale === 'en' ? 'COMMUNITY SAFETY' : 'USALAMA WA JAMII'}</small>
          </span>
        </Link>
        <nav className="community-header-nav" aria-label={common.siteNavigation}>
          <Link href="/workspace/help">{t.navHelp}</Link>
          <Link href="/workspace">{t.navServices}</Link>
          <Link className="admin-entry-link" href="/admin">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M12 2.8 20 6v5.2c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3.2Z" />
              <path d="m8.5 12.2 2.2 2.2 4.8-5" />
            </svg>
            {t.navAdmin}
          </Link>
        </nav>
      </header>

      <main className="task-front-door">
        <section className="task-hero" aria-labelledby="task-heading">
          <div className="task-hero-copy">
            <span className="task-kicker">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M12 2.8 20 6v5.2c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3.2Z" />
                <path d="m8.5 12.2 2.2 2.2 4.8-5" />
              </svg>
              {t.kicker}
            </span>
            <h1 id="task-heading">{t.heading}</h1>
            <p>{t.intro}</p>
            <div className="task-safety-note">
              <span aria-hidden="true">i</span>
              <p>
                {t.safety.split('112')[0]}
                <a href="tel:112">112</a>
                {t.safety.split('112')[1]}
              </p>
            </div>
          </div>

          <div className="task-choice-list" aria-label={common.serviceChoices}>
            {taskPaths.map((task) => (
              <Link
                className={`task-choice-link task-choice-${task.tone}`}
                href={task.href}
                key={task.href}
              >
                <span className="task-choice-number">{task.number}</span>
                <span className="task-choice-copy">
                  <strong>{task.label}</strong>
                  <small>{task.detail}</small>
                </span>
                <span className="task-choice-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="community-home-footer task-footer">
        <div className="task-footer-grid">
          <section className="task-footer-about" aria-label={common.aboutLabel}>
            <Link className="task-footer-brand" href="/">
              <CivicWatchMark />
              <span>
                <strong>CivicWatch</strong>
                <small>COMMUNITY SAFETY</small>
              </span>
            </Link>
            <p>{t.about}</p>
          </section>

          <nav className="task-footer-nav" aria-label={common.footerNavigation}>
            <h2>{t.navHelp}</h2>
            <Link href="/workspace/help">{t.emergencyContacts}</Link>
            <a href="tel:112">112 · {t.emergency}</a>
          </nav>

          <nav className="task-footer-nav" aria-label={t.choices[2][0]}>
            <h2>{t.choices[2][0]}</h2>
            <Link href="/workspace/learn">{getPublicCopy(locale).learn.title}</Link>
          </nav>

          <nav className="task-footer-nav" aria-label={t.navServices}>
            <h2>{t.navServices}</h2>
            <Link href="/workspace">{t.navServices}</Link>
            <Link href="/workspace/report">{t.choices[1][0]}</Link>
          </nav>

          <section
            className="task-footer-preferences"
            aria-labelledby="task-footer-preferences-heading"
          >
            <h2 id="task-footer-preferences-heading">{t.preferences}</h2>
            <p>{t.preferenceNote}</p>
            <div className="public-preference-controls">
              <LanguageSwitcher locale={locale} />
              <ThemeToggle locale={locale} theme={theme} />
            </div>
          </section>
        </div>

        <div className="task-footer-bottom">
          <span>{t.footer}</span>
          <span className="task-footer-tagline">{t.footerTagline}</span>
          <details className="photo-credits task-photo-credits">
            <summary>{t.photoCredits}</summary>
            <div>
              <span>
                {t.communityGathering}{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Large_gathering_of_Maasai_women_during_community_session_in_Kajiado_County.jpg"
                  target="_blank"
                  rel="noreferrer"
                >
                  Mark Myles Mugambi
                </a>{' '}
                /{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noreferrer"
                >
                  CC BY-SA 4.0
                </a>
              </span>
            </div>
          </details>
        </div>
      </footer>
    </div>
  );
}
