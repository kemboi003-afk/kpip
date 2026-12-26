import { getCommunityReports } from './community-reports';
import { ReportQueueTable } from './report-queue-table';

export async function ReportQueuePreview() {
  const reports = await getCommunityReports();
  if (!reports) return null;

  return (
    <section className="admin-report-queue" aria-labelledby="report-queue-heading">
      <div className="admin-queue-heading">
        <div>
          <span className="workspace-eyebrow">COMMUNITY INTAKE</span>
          <h1 id="report-queue-heading">Reports to review</h1>
        </div>
      </div>
      <ReportQueueTable reports={reports} />
    </section>
  );
}
