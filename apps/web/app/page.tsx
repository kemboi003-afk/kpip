import { ApiConnection } from './components/api-connection';

export const dynamic = 'force-dynamic';

const metrics = [
  { label: 'Recorded incidents', note: 'All workflow states' },
  { label: 'Verified incidents', note: 'Human reviewed' },
  { label: 'Awaiting verification', note: 'Staff review queue' },
  { label: 'Active warnings', note: 'Approved and in date' },
];

const modules = [
  {
    id: 'incidents',
    name: 'Incident management',
    detail: 'Structured event records and review history',
  },
  { id: 'reports', name: 'Community reports', detail: 'Safe intake for authorized monitors' },
  { id: 'verification', name: 'Verification', detail: 'Source assessment and decision trail' },
  { id: 'warnings', name: 'Early warning', detail: 'Analyst-reviewed indicators and bulletins' },
  { id: 'responses', name: 'Peace responses', detail: 'Authorized referrals and follow-up' },
  {
    id: 'humanitarian',
    name: 'Humanitarian impact',
    detail: 'Aggregated community impact monitoring',
  },
  {
    id: 'research',
    name: 'Research and publications',
    detail: 'Sourced analysis and approval workflow',
  },
];

export default function HomePage() {
  return (
    <div className="workspace">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="KPIP dashboard home">
          <span className="brand-mark">K</span>
          <span>
            <strong>KPIP</strong>
            <small>Peace intelligence</small>
          </span>
        </a>
        <div className="pilot-switcher">
          <span className="switcher-label">ACTIVE WORKSPACE</span>
          <strong>Nairobi County</strong>
          <span className="pilot-tag">
            <i /> Controlled pilot
          </span>
        </div>
        <nav aria-label="Workspace navigation" className="side-nav">
          <a className="nav-link active" href="#overview">
            <span className="nav-icon">◫</span>Overview
          </a>
          <div className="nav-section-label">INTELLIGENCE</div>
          <a className="nav-link" href="#incidents">
            <span className="nav-icon">⌑</span>Incidents
          </a>
          <a className="nav-link" href="#reports">
            <span className="nav-icon">▤</span>Reports
          </a>
          <a className="nav-link" href="#verification">
            <span className="nav-icon">✓</span>Verification
          </a>
          <a className="nav-link" href="#warnings">
            <span className="nav-icon">⌁</span>Early warning
          </a>
          <div className="nav-section-label">COORDINATION</div>
          <a className="nav-link" href="#responses">
            <span className="nav-icon">↗</span>Peace responses
          </a>
          <a className="nav-link" href="#humanitarian">
            <span className="nav-icon">H</span>Humanitarian
          </a>
          <a className="nav-link" href="#research">
            <span className="nav-icon">▧</span>Research
          </a>
        </nav>
        <div className="sidebar-footer">
          <span className="avatar">D</span>
          <span className="profile-copy">
            <strong>Development workspace</strong>
            <small>Local preview · no sign-in</small>
          </span>
          <span className="profile-menu" aria-hidden="true">
            ···
          </span>
        </div>
      </aside>

      <main className="main-panel" id="overview">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <b>/</b>
            <strong>Overview</strong>
          </div>
          <div className="topbar-right">
            <span className="environment-chip">LOCAL PREVIEW</span>
            <ApiConnection />
          </div>
        </header>
        <div className="content-wrap">
          <section className="page-heading">
            <div>
              <p className="eyebrow">INTELLIGENCE DASHBOARD</p>
              <h1>Nairobi overview</h1>
              <p className="heading-copy">
                A measured view of reviewed information for the controlled pilot.
              </p>
            </div>
            <div className="period-control" aria-label="Reporting period">
              <span className="period-dot" />
              Reporting period <strong>Last 30 days</strong>
            </div>
          </section>

          <section className="connection-banner" aria-label="Data availability">
            <div className="banner-symbol">i</div>
            <div>
              <strong>Dashboard metrics are not implemented yet</strong>
              <p>
                This workspace checks database readiness, but totals, review queues and map queries
                are still under development. No demo incident figures are shown.
              </p>
            </div>
            <span className="banner-state">AWAITING DATABASE</span>
          </section>

          <section className="metric-grid" aria-label="Incident metrics">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-card-top">
                  <span>{metric.label}</span>
                  <span className="metric-glyph">—</span>
                </div>
                <div className="metric-value">—</div>
                <div className="metric-note">
                  <span className="muted-dot" />
                  {metric.note}
                  <span className="unavailable">Unavailable</span>
                </div>
              </article>
            ))}
          </section>

          <div className="overview-grid">
            <section className="panel map-panel">
              <div className="panel-heading">
                <div>
                  <h2>Geographic overview</h2>
                  <p>Aggregated incident information by area</p>
                </div>
                <button className="quiet-button" type="button" disabled>
                  Map view <span>⌄</span>
                </button>
              </div>
              <div className="map-placeholder">
                <div className="map-lines" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="map-message">
                  <span className="map-pin">⌖</span>
                  <strong>Map data will appear here</strong>
                  <p>Administrative boundaries and approved aggregates have not been connected.</p>
                </div>
                <div className="map-caption">
                  <span className="legend-mark" />
                  Approved aggregate locations only <span className="caption-divider" /> No precise
                  coordinates displayed
                </div>
              </div>
            </section>
            <section className="panel queue-panel">
              <div className="panel-heading">
                <div>
                  <h2>Review queue</h2>
                  <p>Items requiring staff attention</p>
                </div>
                <span className="count-pill">—</span>
              </div>
              <div className="empty-queue">
                <span className="empty-icon">☷</span>
                <strong>Queue unavailable</strong>
                <p>Connect the database to load reports awaiting screening and verification.</p>
              </div>
              <button className="text-action" type="button" disabled>
                Open verification queue <span>→</span>
              </button>
            </section>
          </div>

          <section className="panel module-panel">
            <div className="panel-heading module-heading">
              <div>
                <h2>Platform modules</h2>
                <p>Connected workflows planned for the Nairobi pilot</p>
              </div>
              <span className="module-count">7 supporting modules in roadmap</span>
            </div>
            <div className="module-grid">
              {modules.map((module) => (
                <article className="module-card" id={module.id} key={module.id}>
                  <div className="module-icon">{module.name.slice(0, 1)}</div>
                  <div className="module-copy">
                    <strong>{module.name}</strong>
                    <p>{module.detail}</p>
                  </div>
                  <span className="status-tag">Planned</span>
                </article>
              ))}
            </div>
          </section>
          <footer className="page-footer">
            <span>KPIP · Nairobi County controlled pilot</span>
            <span>Development preview · synthetic data only</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
