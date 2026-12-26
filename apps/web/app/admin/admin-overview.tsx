import Link from 'next/link';
import { getCommunityReports } from './community-reports';
import { getReportAnalytics } from './report-analytics';

export async function AdminOverview() {
  const reports = await getCommunityReports();
  if (!reports) return null;

  const { categories, areas } = getReportAnalytics(reports);

  return (
    <div className="admin-data-overview">
      <section className="workspace-heading admin-heading">
        <div>
          <span className="workspace-eyebrow">ANALYST WORKSPACE</span>
          <h1>Reports overview</h1>
        </div>
      </section>

      <section className="admin-data-metrics" aria-label="Community report totals">
        <article className="admin-data-metric">
          <span>Reports received</span>
          <strong>{reports.length}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Awaiting review</span>
          <strong>{reports.length}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Reported areas</span>
          <strong>{areas.length}</strong>
        </article>
        <article className="admin-data-metric">
          <span>Categories reported</span>
          <strong>{categories.length}</strong>
        </article>
      </section>

      <section className="admin-overview-links" aria-label="Analyst tools">
        <Link className="admin-overview-card" href="/admin/reports">
          <span>INTAKE</span>
          <strong>Community reports</strong>
          <small>Read and search reports submitted through the community form.</small>
        </Link>
        <Link className="admin-overview-card" href="/admin/analytics">
          <span>ANALYSIS</span>
          <strong>Report analytics</strong>
          <small>Compare submitted reports by category, broad area, and receipt date.</small>
        </Link>
      </section>
    </div>
  );
}
