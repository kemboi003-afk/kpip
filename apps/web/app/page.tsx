import Link from 'next/link';

const taskPaths = [
  {
    number: '01',
    label: 'Get urgent help',
    detail: 'Call or view official emergency contacts',
    href: '/workspace/help',
    tone: 'urgent',
  },
  {
    number: '02',
    label: 'Report a concern',
    detail: 'Use the fictional report preview',
    href: '/workspace/report',
    tone: 'report',
  },
  {
    number: '03',
    label: 'Learn & prepare',
    detail: 'Open trusted first-aid resources',
    href: '/workspace/learn',
    tone: 'learn',
  },
] as const;

function CivicWatchMark() {
  return (
    <span className="civicwatch-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" />
        <path d="M27.5 12.5c-8 1-13.5 6.5-15 15 8.5-1.5 14-7 15-15Z" />
        <path d="M13 27c3.5-4.5 7.5-8 12-10.5" />
      </svg>
    </span>
  );
}

export default function HomePage() {
  return (
    <div className="community-home task-home">
      <header className="community-header task-header">
        <Link className="community-brand" href="/" aria-label="CivicWatch home">
          <CivicWatchMark />
          <span>
            <strong>CivicWatch</strong>
            <small>COMMUNITY SAFETY</small>
          </span>
        </Link>
        <nav className="community-header-nav" aria-label="Site navigation">
          <Link href="/workspace/help">Get help</Link>
          <Link href="/workspace">Community services</Link>
          <Link className="admin-entry-link" href="/admin">
            Admin
          </Link>
        </nav>
      </header>

      <main className="task-front-door">
        <section className="task-hero" aria-labelledby="task-heading">
          <div className="task-hero-copy">
            <span className="task-kicker">COMMUNITY PEACE &amp; SAFETY RESOURCE</span>
            <h1 id="task-heading">What do you need right now?</h1>
            <p>
              Choose the next step. CivicWatch does not receive emergency calls or send responders.
            </p>
            <div className="task-safety-note">
              <span aria-hidden="true">i</span>
              <p>
                <strong>For immediate danger, call 112.</strong> This public preview does not
                collect or store reports.
              </p>
            </div>
          </div>

          <div className="task-choice-list" aria-label="Community service choices">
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
          <section className="task-footer-about" aria-label="About CivicWatch">
            <Link className="task-footer-brand" href="/">
              <CivicWatchMark />
              <span>
                <strong>CivicWatch</strong>
                <small>COMMUNITY SAFETY</small>
              </span>
            </Link>
            <p>Community safety and peacebuilding resources for Nairobi County.</p>
          </section>

          <nav className="task-footer-nav" aria-label="Footer navigation">
            <h2>Explore</h2>
            <Link href="/workspace">Community services</Link>
            <Link href="/workspace/help">Get help</Link>
            <Link href="/workspace/learn">Learn &amp; prepare</Link>
          </nav>

          <section className="task-footer-safety" aria-labelledby="task-footer-safety-heading">
            <h2 id="task-footer-safety-heading">Need urgent help?</h2>
            <p>
              Call <a href="tel:112">112</a>. CivicWatch is not an emergency service.
            </p>
          </section>
        </div>

        <div className="task-footer-bottom">
          <span>© 2026 CivicWatch · Nairobi County pilot preview</span>
          <details className="photo-credits task-photo-credits">
            <summary>Photo credits</summary>
            <div>
              <span>
                Community gathering:{' '}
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
