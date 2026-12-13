import { previewReportsResponseSchema, type PreviewReport } from '@civicwatch/contracts';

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
          <h2 id="report-queue-heading">Community report examples</h2>
        </div>
        <span className="synthetic-record-badge">NO LIVE REPORTS</span>
      </div>
      <p>
        This queue reads in-memory examples from the local development API. Preview entries
        disappear when the API restarts. Nothing is written to the database or disk.
      </p>
      {loadError ? (
        <p className="admin-queue-empty" role="alert">
          Local API unavailable. Start the backend to load the shared example and session entries.
        </p>
      ) : reports.length > 0 ? (
        <div className="admin-queue-table-wrap">
          <table className="admin-queue-table">
            <thead>
              <tr>
                <th scope="col">Preview reference</th>
                <th scope="col">Category</th>
                <th scope="col">Approx. date</th>
                <th scope="col">Broad area</th>
                <th scope="col">Description</th>
                <th scope="col">Source type</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.reference}>
                  <th scope="row">{report.reference}</th>
                  <td>{report.category}</td>
                  <td>{report.approximateDate || 'Not provided'}</td>
                  <td>{report.broadArea}</td>
                  <td className="admin-queue-description">{report.description}</td>
                  <td>{report.sourceType || 'Not provided'}</td>
                  <td>
                    <span className="queue-stage">
                      {report.origin === 'Synthetic example'
                        ? 'Synthetic example'
                        : 'Session preview · not reviewed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-queue-empty">No preview entries are available in this environment.</p>
      )}
    </section>
  );
}
