import Image from 'next/image';
import Link from 'next/link';

const modules = [
  {
    slug: 'dashboard',
    name: 'Intelligence dashboard',
    detail: 'See approved, aggregated information in context.',
  },
  {
    slug: 'incidents',
    name: 'Incident management',
    detail: 'Keep structured records and review history together.',
  },
  {
    slug: 'reports',
    name: 'Community reporting',
    detail: 'Design safe intake for authorized peace monitors.',
  },
  {
    slug: 'verification',
    name: 'Verification',
    detail: 'Assess evidence, provenance and uncertainty.',
  },
  {
    slug: 'early-warning',
    name: 'Early warning',
    detail: 'Notice patterns through transparent indicators.',
  },
  {
    slug: 'responses',
    name: 'Peace response',
    detail: 'Coordinate and review thoughtful follow-up.',
  },
  {
    slug: 'humanitarian',
    name: 'Humanitarian impact',
    detail: 'Understand community needs through aggregates.',
  },
  {
    slug: 'research',
    name: 'Research & publications',
    detail: 'Share sourced analysis with context and limits.',
  },
];

function PeaceMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M19 42c8-2 13-8 17-19 2 8 6 13 12 15-7 2-12 1-17-3-3 4-7 6-12 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 37c5 0 10 2 14 6M29 31c4 0 8 1 11 4M34 25c3 0 6 1 9 3M18 46c8-3 15-10 20-22"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function HomePage() {
  return (
    <main className="site-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="KPIP home">
          <span className="brand-seal">
            <PeaceMark />
          </span>
          <span className="brand-words">
            <strong>KPIP</strong>
            <small>KENYA PEACE INTELLIGENCE PLATFORM</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="current" href="#top">
            Home
          </a>
          <a href="#promise">Our promise</a>
          <a href="#work">How we work</a>
        </nav>
        <Link className="header-link" href="/workspace">
          Explore the platform <Arrow />
        </Link>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-texture" aria-hidden="true" />
        <div className="hero-photo">
          <Image
            src="/images/children-playing.jpg"
            alt="A child playing with a rolling tire"
            fill
            priority
            sizes="(max-width: 680px) 100vw, 50vw"
          />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">
            <span /> LISTEN · CONNECT · BUILD PEACE
          </p>
          <h1 id="hero-title">
            Peace
            <br />
            <em>starts with us.</em>
          </h1>
          <p className="hero-intro">
            Hear every voice. See the whole picture. Move forward together.
          </p>
          <a className="button-light" href="#promise">
            Our promise <Arrow />
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="hero-emblem">
            <PeaceMark />
          </div>
          <span className="art-caption caption-one">LISTEN</span>
          <span className="art-caption caption-two">UNDERSTAND</span>
          <span className="art-caption caption-three">CONNECT</span>
        </div>
        <div className="hero-bottom">
          <span>PEOPLE · DIGNITY · POSSIBILITY</span>
          <span>
            KENYA <i />
          </span>
        </div>
      </section>

      <section className="community-section" id="promise">
        <div className="community-heading">
          <div>
            <span className="section-index">PEOPLE FIRST</span>
            <h2>
              Peace is built
              <br />
              <em>in everyday life.</em>
            </h2>
          </div>
          <p>
            In the games we play, the work we share and the care we show each other. Every community
            deserves to be seen with dignity.
          </p>
        </div>
        <div className="photo-grid">
          <figure className="photo-card photo-market">
            <Image
              src="/images/market-vendor.jpg"
              alt="Women working at an outdoor food market"
              fill
              sizes="(max-width: 680px) 100vw, 30vw"
            />
            <figcaption>
              <span>WORK · COMMUNITY</span>
              <strong>Everyday strength.</strong>
            </figcaption>
          </figure>
          <figure className="photo-card photo-neighborhood">
            <Image
              src="/images/neighborhood-street.jpg"
              alt="Homes and paths in a close-knit neighborhood"
              fill
              sizes="(max-width: 680px) 100vw, 30vw"
            />
            <figcaption>
              <span>HOME · BELONGING</span>
              <strong>Every voice matters.</strong>
            </figcaption>
          </figure>
        </div>
        <p className="community-note">Real moments. Shared hopes. A future shaped together.</p>
      </section>

      <section className="work-section" id="work">
        <div className="work-intro">
          <span className="section-index">OUR COMMITMENT</span>
          <h2>
            Listen well.
            <br />
            <em>Act with care.</em>
          </h2>
          <p>
            KPIP helps people and organisations understand community safety and work together for
            peace.
          </p>
          <Link className="work-mark" href="/workspace">
            <PeaceMark />
            <span>
              EXPLORE
              <br />
              THE PLATFORM
            </span>
          </Link>
        </div>
        <div className="work-list">
          {modules.map((module, index) => (
            <Link className="work-row" href={`/workspace/${module.slug}`} key={module.name}>
              <span className="work-number">0{index + 1}</span>
              <div>
                <h3>{module.name}</h3>
                <p>{module.detail}</p>
              </div>
              <span className="work-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing-message">
        <PeaceMark />
        <p>
          Different voices.
          <br />
          <em>One peaceful future.</em>
        </p>
        <a href="#top" aria-label="Back to top">
          ↑
        </a>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">
          <PeaceMark />
          <strong>KPIP</strong>
        </a>
        <p>
          Kenya Peace Intelligence Platform
          <br />
          Peace starts with us.
        </p>
        <details className="photo-credits">
          <summary>Photo credits</summary>
          <div>
            <span>Children at play: </span>
            <a
              href="https://commons.wikimedia.org/wiki/File:Play_is_excercise._Nairobi,_Kenya.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Job Wafula
            </a>
            <span> · </span>
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 4.0
            </a>
            <span>Market: </span>
            <a
              href="https://commons.wikimedia.org/wiki/File:A_woman_selling_dough_nuts.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Rotichjosphat
            </a>
            <span> · </span>
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 4.0
            </a>
            <span>Neighbourhood: </span>
            <a
              href="https://commons.wikimedia.org/wiki/File:Kibera_rooftops_and_streets.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Genvessel
            </a>
            <span> · </span>
            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
              CC BY 2.0
            </a>
          </div>
        </details>
      </footer>
    </main>
  );
}
