import { getCommunityReports } from './community-reports';
import { getReportAnalytics } from './report-analytics';

function ReportBarGroup({
  title,
  eyebrow,
  values,
}: {
  title: string;
  eyebrow: string;
  values: [string, number][];
}) {
  const maximum = values[0]?.[1] ?? 1;

  return (
    <section className="admin-data-breakdown" aria-label={title}>
      <div className="incident-panel-heading">
        <div>
          <span className="workspace-eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
      </div>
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
        <p className="admin-data-empty">
          This summary appears when community reports are submitted.
        </p>
      )}
    </section>
  );
}

export async function AdminAnalytics() {
  const reportResult = await getCommunityReports();
  const reports = reportResult ?? [];

  const { categories, areas, receivedDates } = getReportAnalytics(reports);

  return (
    <div className="admin-data-overview">
      <section className="workspace-heading admin-heading">
        <div>
          <span className="workspace-eyebrow">ANALYST WORKSPACE</span>
          <h1>Report analytics</h1>
        </div>
      </section>

      <p className="admin-data-analysis-note">
        {reportResult
          ? 'These charts count community submissions. They do not show verified incidents or establish insecurity hotspots.'
          : 'The report service is not connected to this deployment, so report analytics are unavailable.'}
      </p>

      <section className="admin-data-metrics" aria-label="Records included in these summaries">
        <article className="admin-data-metric">
          <span>Reports included</span>
          <strong>{reportResult ? reports.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Categories</span>
          <strong>{reportResult ? categories.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Broad areas</span>
          <strong>{reportResult ? areas.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Receipt dates</span>
          <strong>{reportResult ? receivedDates.length : '—'}</strong>
        </article>
      </section>

      <div className="admin-data-breakdown-grid">
        <ReportBarGroup title="By category" eyebrow="SUBMITTED REPORTS" values={categories} />
        <ReportBarGroup title="By broad area" eyebrow="AREA AS ENTERED IN REPORTS" values={areas} />
        <ReportBarGroup
          title="Received over time"
          eyebrow="RECEIPT DATE · EAST AFRICA TIME"
          values={receivedDates}
        />
      </div>
    </div>
  );
}
