import { previewReportsResponseSchema, type PreviewReport } from '@civicwatch/contracts';
import { ReportQueueTable } from './report-queue-table';

const apiBaseUrl = process.env.API_BASE_URL ?? 'http://127.0.0.1:4000/api/v1';

export async function ReportQueuePreview() {
  let reports: PreviewReport[] = [];
  let loadError = false;

  try {
    const response = await fetch(`${apiBaseUrl}/dev/preview-reports`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(1200),
    });
    if (!response.ok) throw new Error('Preview API unavailable');
    const parsed = previewReportsResponseSchema.safeParse(await response.json());
    if (!parsed.success) throw new Error('Invalid preview API response');
    reports = parsed.data.reports;
  } catch {
    loadError = true;
  }

  return (
    <section className="admin-report-queue" aria-labelledby="report-queue-heading">
      <div className="admin-queue-heading">
        <div>
          <span className="workspace-eyebrow">LOCAL PREVIEW DATA</span>
          <h2 id="report-queue-heading">Public report queue</h2>
        </div>
        <span className="synthetic-record-badge">NO LIVE REPORTS</span>
      </div>
      <p>
        This queue shows fictional public-report previews from the local development API. Entries
        disappear when the API restarts. Nothing is written to the database or disk.
      </p>
      {loadError ? (
        <p className="admin-queue-empty" role="alert">
          Local API unavailable. Start the backend to load the shared example and session entries.
        </p>
      ) : (
        <ReportQueueTable reports={reports} />
      )}
    </section>
  );
}
