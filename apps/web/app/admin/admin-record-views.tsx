import type { PreviewReport } from '@civicwatch/contracts';

function eventTime(report: PreviewReport): string {
  const date = report.approximateDate || 'Date not provided';
  return report.approximateTime ? `${date} · ${report.approximateTime}` : date;
}

function ReportReviewHeader({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail: string;
}) {
  return (
    <header className="admin-page-heading">
      <div>
        <span className="workspace-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <p>{detail}</p>
    </header>
  );
}

export function ReviewRecords({ reports }: { reports: PreviewReport[] | null }) {
  const entries = reports ?? [];
  return (
    <section className="admin-review-page" aria-labelledby="review-heading">
      <ReportReviewHeader
        detail="Read the submitted event details and source context together. Reports are not verified incidents."
        eyebrow="INCIDENT AND SOURCE REVIEW"
        title="Review reports"
      />
      <h2 className="admin-list-heading" id="review-heading">
        Reports to review <span>{reports ? reports.length : '—'}</span>
      </h2>
      {!reports ? (
        <p className="admin-empty-state">
          Report data is unavailable because the service is not connected.
        </p>
      ) : entries.length ? (
        <div className="admin-submission-list">
          {entries.map((report) => (
            <article
              className="admin-submission-card"
              id={`report-${report.reference}`}
              key={report.reference}
            >
              <header className="admin-submission-header">
                <div>
                  <span className="admin-submission-reference">{report.reference}</span>
                  <h2>{report.category}</h2>
                </div>
                <span className="admin-review-status">Needs human review</span>
              </header>
              <p className="admin-submission-description">{report.description}</p>
              <dl className="admin-submission-fields">
                <div>
                  <dt>Approximate event time</dt>
                  <dd>{eventTime(report)}</dd>
                </div>
                <div>
                  <dt>Broad area</dt>
                  <dd>{report.broadArea}</dd>
                </div>
                <div>
                  <dt>Source type</dt>
                  <dd>{report.sourceType || 'Not provided'}</dd>
                </div>
              </dl>
              <p className="admin-review-caveat">
                A report or its source type does not establish that an event is verified.
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="admin-empty-state">No report records are available for review.</p>
      )}
    </section>
  );
}
