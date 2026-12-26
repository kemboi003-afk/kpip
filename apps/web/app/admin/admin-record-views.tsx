import type { PreviewReport } from '@civicwatch/contracts';

function formatReceivedAt(value: string): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(value));
}

function ReportEventTime({ report }: { report: PreviewReport }) {
  return (
    <>
      {report.approximateDate || 'Date not provided'}
      {report.approximateTime ? ` · ${report.approximateTime}` : ' · time not provided'}
    </>
  );
}

export function IncidentRecords({ reports }: { reports: PreviewReport[] }) {
  return (
    <section className="admin-report-queue" aria-labelledby="incident-records-heading">
      <div className="admin-queue-heading">
        <div>
          <span className="workspace-eyebrow">COMMUNITY REPORTS</span>
          <h1 id="incident-records-heading">Incident assessment</h1>
        </div>
      </div>
      <p className="admin-module-lead">
        Review reported event details before creating or linking a normalized incident record.
        Reports remain unverified until a reviewer completes that process.
      </p>
      {reports.length ? (
        <div className="admin-queue-table-wrap">
          <table className="admin-queue-table">
            <thead>
              <tr>
                <th scope="col">Report</th>
                <th scope="col">Reported event</th>
                <th scope="col">Event date / time</th>
                <th scope="col">General area</th>
                <th scope="col">Received</th>
                <th scope="col">Record state</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.reference}>
                  <th scope="row">{report.reference}</th>
                  <td>
                    <strong>{report.category}</strong>
                    <span className="admin-cell-detail">{report.description}</span>
                  </td>
                  <td>
                    <ReportEventTime report={report} />
                  </td>
                  <td>{report.broadArea}</td>
                  <td>{formatReceivedAt(report.receivedAt)}</td>
                  <td>Report received</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-queue-empty">No community reports are available for assessment.</p>
      )}
    </section>
  );
}

export function VerificationReview({ reports }: { reports: PreviewReport[] }) {
  return (
    <section className="admin-report-queue" aria-labelledby="verification-heading">
      <div className="admin-queue-heading">
        <div>
          <span className="workspace-eyebrow">SOURCE AND EVIDENCE</span>
          <h1 id="verification-heading">Verification review</h1>
        </div>
      </div>
      <p className="admin-module-lead">
        Review the source information submitted by the community. A source type or report count does
        not establish that an event is verified.
      </p>
      {reports.length ? (
        <div className="admin-queue-table-wrap">
          <table className="admin-queue-table">
            <thead>
              <tr>
                <th scope="col">Report</th>
                <th scope="col">Source type</th>
                <th scope="col">Reported event</th>
                <th scope="col">Supporting evidence</th>
                <th scope="col">Verification state</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.reference}>
                  <th scope="row">{report.reference}</th>
                  <td>{report.sourceType || 'Not provided'}</td>
                  <td>
                    <strong>{report.category}</strong>
                    <span className="admin-cell-detail">
                      <ReportEventTime report={report} /> · {report.broadArea}
                    </span>
                  </td>
                  <td>No attachment submitted</td>
                  <td>Not verified</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-queue-empty">
          No community reports are available for verification review.
        </p>
      )}
    </section>
  );
}
