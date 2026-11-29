import { ApiConnection } from './components/api-connection';

export const dynamic = 'force-dynamic';

const metrics = [
  { label: 'Community reports', detail: 'Received across the pilot' },
  { label: 'Verified events', detail: 'Reviewed by trained analysts' },
  { label: 'Signals to review', detail: 'Awaiting human assessment' },
  { label: 'Peace responses', detail: 'Follow-up and coordination' },
];

const modules = [
  {
    id: 'incidents',
    mark: '01',
    name: 'Incident records',
    detail: 'Document events with a clear evidence trail.',
  },
  {
    id: 'reports',
    mark: '02',
    name: 'Community reports',
    detail: 'A safer path from local signal to analyst review.',
  },
  {
    id: 'verification',
    mark: '03',
    name: 'Verification',
    detail: 'Assess sources, confidence and corroboration.',
  },
  {
    id: 'warnings',
    mark: '04',
    name: 'Early warning',
    detail: 'Surface indicators for careful human review.',
  },
  {
    id: 'responses',
    mark: '05',
    name: 'Peace responses',
    detail: 'Connect insight with appropriate local action.',
  },
  {
    id: 'humanitarian',
    mark: '06',
    name: 'Community impact',
    detail: 'Understand needs through protected aggregates.',
  },
  {
    id: 'research',
    mark: '07',
    name: 'Research & learning',
    detail: 'Turn evidence into accountable analysis.',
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
        d="M24 37c5 0 10 2 14 6M29 31c4 0 8 1 11 4M34 25c3 0 6 1 9 3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M18 46c8-3 15-10 20-22"
        stroke="currentColor"
        strokeWidth="1.2"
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
          <a className="current" href="#overview">
            The observatory
          </a>
          <a href="#approach">Our approach</a>
          <a href="#modules">Platform</a>
        </nav>
        <div className="header-meta">
          <span className="pilot-label">
            <i /> NAIROBI PILOT
          </span>
          <ApiConnection />
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-texture" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-kicker">
            <span /> AN OBSERVATORY FOR PEACE
          </p>
          <h1 id="hero-title">
            See the signals.
            <br />
            <em>Strengthen the ties.</em>
          </h1>
          <p className="hero-intro">
            A locally grounded view of community safety and the work that helps prevent harm. Built
            to support people who listen, verify and act for peace.
          </p>
          <div className="hero-actions">
            <a className="button-light" href="#overview">
              Enter the observatory <Arrow />
            </a>
            <a className="hero-link" href="#approach">
              How we work <span aria-hidden="true">↓</span>
            </a>
          </div>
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
          <div className="hero-stamp">
            <span>PEACE IS</span>
            <strong>
              LOCAL
              <br />
              WORK
            </strong>
            <i>✳</i>
          </div>
        </div>
        <div className="hero-bottom">
          <span>NAIROBI COUNTY · CONTROLLED PILOT</span>
          <span>
            01 — 03 <i />
          </span>
        </div>
      </section>

      <section className="approach-strip" id="approach">
        <div className="approach-heading">
          <span className="section-index">A / THE PRINCIPLE</span>
          <h2>
            Peace is more than
            <br />
            the absence of conflict.
          </h2>
        </div>
        <p>
          It is the everyday work of trust, understanding and care. KPIP brings together carefully
          reviewed information so local organisations can see patterns, learn from communities and
          coordinate thoughtful responses.
        </p>
        <div className="approach-seal">
          <PeaceMark />
          <span>
            PEOPLE
            <br />
            BEFORE DATA
          </span>
        </div>
      </section>

      <section className="observatory" id="overview">
        <div className="section-heading">
          <div>
            <span className="section-index">B / THE OBSERVATORY</span>
            <h2>
              A clearer view,
              <br />
              <em>with care.</em>
            </h2>
          </div>
          <div className="section-heading-right">
            <span className="location-label">
              <i /> NAIROBI COUNTY
            </span>
            <p>Information will appear here as reviewed data and approved sources are connected.</p>
          </div>
        </div>
        <div className="data-note">
          <span className="note-mark">i</span>
          <div>
            <strong>This pilot workspace is still being prepared.</strong>
            <p>
              Live reports, incident totals and map layers are not connected. We will only show
              information that has a clear source and has been reviewed. No sample incidents or
              invented figures are used here.
            </p>
          </div>
          <span className="note-status">DATA NOT CONNECTED</span>
        </div>
        <div className="metric-grid" aria-label="Workspace measures unavailable">
          {metrics.map((metric, index) => (
            <article className="metric-card" key={metric.label}>
              <div className="metric-top">
                <span>0{index + 1}</span>
                <span className="metric-spark" aria-hidden="true">
                  ⌁
                </span>
              </div>
              <div className="metric-value">—</div>
              <h3>{metric.label}</h3>
              <p>{metric.detail}</p>
              <span className="metric-state">AWAITING REVIEWED DATA</span>
            </article>
          ))}
        </div>
        <div className="lower-grid">
          <section className="map-panel">
            <div className="panel-title">
              <div>
                <span className="section-index">PLACE & CONTEXT</span>
                <h3>Communities, in context</h3>
              </div>
              <span className="map-status">MAP LAYERS PENDING</span>
            </div>
            <div
              className="map-art"
              aria-label="Map visualization unavailable until approved geographic data is connected"
            >
              <svg viewBox="0 0 720 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path
                  d="M-25 192C86 121 135 168 218 107s136-52 213-13 126 66 310-15M-15 240c117-74 160-11 260-80s143-94 226-37 155 74 279 0M-23 144C86 73 143 116 221 59s147-72 230-19 124 64 305-17M-30 90C63 39 144 67 221 20s157-53 238 0 149 55 294-11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M77 279c29-64 48-114 112-160S278 65 300 0M257 283c19-51 61-72 108-113S430 93 453 0M499 285c-39-75-32-136 24-185S610 46 634 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="360"
                  cy="137"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="3 7"
                />
                <circle cx="360" cy="137" r="30" fill="none" stroke="currentColor" />
                <circle cx="360" cy="137" r="4" fill="currentColor" />
              </svg>
              <div className="map-empty">
                <span>⌖</span>
                <strong>Place-based insight, when ready</strong>
                <p>Approved area boundaries and aggregated data will live here.</p>
              </div>
              <span className="map-footnote">NO PRECISE LOCATIONS · COMMUNITY SAFETY FIRST</span>
            </div>
          </section>
          <section className="review-panel">
            <div className="panel-title">
              <div>
                <span className="section-index">HUMAN REVIEW</span>
                <h3>Attention & care</h3>
              </div>
              <span className="review-number">—</span>
            </div>
            <div className="review-illustration">
              <div className="review-ring ring-a" />
              <div className="review-ring ring-b" />
              <PeaceMark />
            </div>
            <p className="review-lead">Every signal deserves context.</p>
            <p className="review-copy">
              A trained person should assess source quality and uncertainty before information
              becomes insight.
            </p>
            <div className="review-footer">
              <span>VERIFICATION QUEUE</span>
              <span>NOT CONNECTED</span>
            </div>
          </section>
        </div>
      </section>

      <section className="modules-section" id="modules">
        <div className="modules-intro">
          <span className="section-index">C / HOW THE WORK CONNECTS</span>
          <h2>
            From listening
            <br />
            to lasting action.
          </h2>
          <p>
            One careful thread from community signals through verification, shared understanding and
            response.
          </p>
          <a href="#top">
            Back to the beginning <Arrow />
          </a>
        </div>
        <div className="module-list">
          {modules.map((module) => (
            <article className="module-row" id={module.id} key={module.id}>
              <span className="module-number">{module.mark}</span>
              <div>
                <h3>{module.name}</h3>
                <p>{module.detail}</p>
              </div>
              <span className="module-planned">IN DEVELOPMENT</span>
              <span className="module-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">
          <PeaceMark />
          <strong>KPIP</strong>
        </a>
        <p>
          Kenya Peace Intelligence Platform
          <br />A careful instrument for locally led peacebuilding.
        </p>
        <span>NAIROBI COUNTY · DEVELOPMENT PREVIEW</span>
      </footer>
    </main>
  );
}
