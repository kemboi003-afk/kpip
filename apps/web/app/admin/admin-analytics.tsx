import { getCommunityReports } from './community-reports';
import { AreaMapPanel } from './area-map-panel';
import { getReportAnalytics } from './report-analytics';

function ReportBarGroup({ title, values }: { title: string; values: [string, number][] }) {
  const maximum = values[0]?.[1] ?? 1;

  return (
    <section className="admin-analysis-card">
      <h2>{title}</h2>
      {values.length ? (
        <ul className="admin-data-bar-list">
          {values.map(([label, count]) => (
            <li key={label}>
              <div>
                <span>{label}</span>
                <strong>{count}</strong>
              </div>
              <span className="admin-data-bar" aria-hidden="true">
                <i style={{ width: `${(count / maximum) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="admin-data-empty">No report summary is available.</p>
      )}
    </section>
  );
}

export async function AdminAnalytics() {
  const reports = await getCommunityReports();
  const summary = getReportAnalytics(reports ?? []);

  return (
    <div className="admin-analysis-page">
      <header className="admin-page-heading">
        <div>
          <span className="workspace-eyebrow">COMMUNITY REPORTS</span>
          <h1>Areas &amp; trends</h1>
        </div>
        <p>Counts reflect submitted categories, broad areas and receipt dates.</p>
      </header>

      {!reports && (
        <p className="admin-service-note" role="status">
          Report data is unavailable because the report service is not connected.
        </p>
      )}

      <section className="admin-data-metrics" aria-label="Report summary">
        <article className="admin-data-metric">
          <span>Reports</span>
          <strong>{reports ? reports.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Categories</span>
          <strong>{reports ? summary.categories.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Broad areas</span>
          <strong>{reports ? summary.areas.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Receipt dates</span>
          <strong>{reports ? summary.receivedDates.length : '—'}</strong>
        </article>
      </section>

      <div className="admin-analysis-grid">
        <div className="admin-analysis-charts">
          <ReportBarGroup title="Reports by category" values={summary.categories} />
          <ReportBarGroup title="Reports by broad area" values={summary.areas} />
          <ReportBarGroup title="Reports over time" values={summary.receivedDates} />
        </div>
        <aside className="admin-map-card">
          <div className="admin-analysis-card-heading">
            <div>
              <span className="workspace-eyebrow">AREA VIEW</span>
              <h2>Reported locations</h2>
            </div>
          </div>
          <AreaMapPanel />
        </aside>
      </div>
    </div>
  );
}
