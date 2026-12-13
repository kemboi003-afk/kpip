import Link from 'next/link';

const services = [
  {
    number: '01',
    label: 'SHARE A CONCERN',
    title: 'Report an incident',
    detail: 'Use a short preview form to describe what happened and the general area.',
    href: '/workspace/report',
    action: 'Open report preview',
    icon: 'report',
  },
  {
    number: '02',
    label: 'BUILD CONFIDENCE',
    title: 'Learn first aid',
    detail: 'Explore practical first-aid learning from established providers.',
    href: '/workspace/learn',
    action: 'Explore learning',
    icon: 'learn',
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

function ServiceIcon({ kind }: { kind: (typeof services)[number]['icon'] }) {
  if (kind === 'report') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M9 5.5h9l5 5V26H9V5.5Z" />
        <path d="M18 5.5v5h5M13 16h6M13 20h6" />
        <path d="M7 9.5v18h14" />
      </svg>
    );
  }
  if (kind === 'learn') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 8.5c4.5-1.8 8.2-.8 11 2v16c-2.8-2.8-6.5-3.8-11-2v-16ZM27 8.5c-4.5-1.8-8.2-.8-11 2v16c2.8-2.8 6.5-3.8 11-2v-16Z" />
        <path d="M10 13h2M10 17h2M20 13h2M20 17h2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 27s9-4.5 9-12V8l-9-3-9 3v7c0 7.5 9 12 9 12Z" />
      <path d="M16 11v8M12 15h8" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="community-home home-redesign">
      <header className="community-header home-header">
        <Link className="community-brand" href="/" aria-label="CivicWatch home">
          <CivicWatchMark />
          <span>
            <strong>CivicWatch</strong>
            <small>COMMUNITY SAFETY</small>
          </span>
        </Link>
        <nav className="community-header-nav" aria-label="Site navigation">
          <Link href="/workspace/help">Get help</Link>
          <Link href="#community-services">Community services</Link>
        </nav>
      </header>

      <main>
        <section className="home-hero" aria-labelledby="home-heading">
          <div className="home-hero-copy">
            <span className="home-eyebrow">
              <i aria-hidden="true" /> A COMMUNITY RESOURCE FOR NAIROBI
            </span>
            <h1 id="home-heading">
              A safer future starts <em>with us.</em>
            </h1>
            <p>
              Find practical support, share a concern, and build the everyday knowledge that helps
              communities look out for one another.
            </p>
            <div className="home-hero-actions">
              <a className="home-primary-action" href="tel:112">
                Call 112 for urgent help <span aria-hidden="true">→</span>
              </a>
              <a className="home-text-action" href="#community-services">
                Browse community services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="home-hero-note">
              <span className="home-note-icon" aria-hidden="true">
                i
              </span>
              <span>
                <strong>Start here, safely.</strong> This preview does not receive or store reports.
              </span>
            </div>
          </div>

          <div className="home-hero-footer" aria-hidden="true">
            <span>PEOPLE FIRST</span>
            <span>LOCAL KNOWLEDGE</span>
            <span>SHARED RESPONSIBILITY</span>
          </div>
        </section>

        <section className="home-urgent-help" aria-labelledby="urgent-help-heading">
          <div className="urgent-help-symbol" aria-hidden="true">
            !
          </div>
          <div className="urgent-help-copy">
            <span className="home-eyebrow">IF SOMEONE IS IN IMMEDIATE DANGER</span>
            <h2 id="urgent-help-heading">Contact emergency services directly.</h2>
            <p>CivicWatch is not an emergency service and cannot send responders.</p>
          </div>
          <div className="urgent-help-actions">
            <a href="tel:112">
              Call 112 <span aria-hidden="true">↗</span>
            </a>
            <Link href="/workspace/help">Other official contacts</Link>
          </div>
        </section>
        <section
          className="home-services-section"
          id="community-services"
          aria-labelledby="services-heading"
        >
          <div className="home-services-heading">
            <div>
              <span className="home-eyebrow">A PLACE TO BEGIN</span>
              <h2 id="services-heading">Choose a next step</h2>
            </div>
            <p>Choose a resource that fits what you need today. You can return here at any time.</p>
          </div>

          <div className="community-service-grid home-service-grid" aria-label="Community services">
            {services.map((service) => (
              <Link
                className="community-service-card home-service-card"
                href={service.href}
                key={service.href}
              >
                <span className="home-service-top">
                  <span className="home-service-icon">
                    <ServiceIcon kind={service.icon} />
                  </span>
                  <span className="service-number">{service.number}</span>
                </span>
                <span className="service-card-copy">
                  <span className="service-label">{service.label}</span>
                  <strong>{service.title}</strong>
                  <span>{service.detail}</span>
                </span>
                <span className="service-card-action">
                  {service.action} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="community-home-footer home-footer">
        <Link className="home-footer-brand" href="/">
          <CivicWatchMark />
          <span>
            <strong>CivicWatch</strong>
            <small>COMMUNITY SAFETY</small>
          </span>
        </Link>
        <span>Community safety &amp; peacebuilding / Nairobi County pilot preview</span>
        <details className="photo-credits home-photo-credits">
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
            <span>
              Community dialogue:{' '}
              <a
                href="https://commons.wikimedia.org/wiki/File:Maasai_woman_leading_community_discussion_in_Kajiado_County.jpg"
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
      </footer>
    </div>
  );
}
