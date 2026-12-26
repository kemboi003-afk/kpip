import Link from 'next/link';
import { getCommunityReports } from './community-reports';
import { workspaceModules } from './modules';
import { getReportAnalytics } from './report-analytics';

export async function AdminOverview() {
  const reports = await getCommunityReports();
  const analytics = reports ? getReportAnalytics(reports) : null;
  const latestReport = reports?.at(-1);

  return (
    <div className="admin-overview-page">
      <section className="admin-overview-intro">
        <span className="workspace-eyebrow">COMMUNITY REPORT WORKSPACE</span>
        <h1>Review what people report.</h1>
        <p>
          Start with the submitted details, then assess the event, source context and broad area.
        </p>
      </section>

      <section className="admin-data-metrics" aria-label="Report summary">
        <article className="admin-data-metric">
          <span>Reports received</span>
          <strong>{reports ? reports.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Categories</span>
          <strong>{analytics ? analytics.categories.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Broad areas</span>
          <strong>{analytics ? analytics.areas.length : '—'}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Latest report</span>
          <strong className="admin-latest-date">
            {latestReport
              ? new Intl.DateTimeFormat('en-KE', {
                  dateStyle: 'medium',
                  timeZone: 'Africa/Nairobi',
                }).format(new Date(latestReport.receivedAt))
              : '—'}
          </strong>
        </article>
      </section>

      {!reports && (
        <p className="admin-service-note" role="status">
          Report data is unavailable because the report service is not connected.
        </p>
      )}

      <section className="admin-workflow-section" aria-labelledby="admin-workflow-heading">
        <div className="admin-section-heading">
          <div>
            <span className="workspace-eyebrow">REVIEW FLOW</span>
            <h2 id="admin-workflow-heading">From submission to analysis</h2>
          </div>
          <p>Each view uses fields already collected by the community report form.</p>
        </div>
        <div className="admin-workflow-grid">
          {workspaceModules.map((module, index) => (
            <Link className="admin-workflow-card" href={`/admin/${module.slug}`} key={module.slug}>
              <span className="admin-workflow-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <small>{module.eyebrow}</small>
                <strong>{module.title}</strong>
                <p>{module.description}</p>
              </div>
              <span className="admin-workflow-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
