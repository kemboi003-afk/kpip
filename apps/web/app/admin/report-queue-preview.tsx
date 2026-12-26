import { getCommunityReports } from './community-reports';
import { ReportQueueTable } from './report-queue-table';

export async function ReportQueuePreview() {
  const reports = await getCommunityReports();

  return (
    <section className="admin-report-queue" aria-labelledby="report-queue-heading">
      <header className="admin-page-heading">
        <div>
          <span className="workspace-eyebrow">SUBMITTED DETAILS</span>
          <h1 id="report-queue-heading">Community reports</h1>
        </div>
        <p>
          Review only the category, event time, broad area, description and source type provided.
        </p>
      </header>
      {reports ? (
        <ReportQueueTable reports={reports} />
      ) : (
        <p className="admin-queue-empty">The report service is not connected to this deployment.</p>
      )}
    </section>
  );
}
