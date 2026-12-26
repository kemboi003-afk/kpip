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

export function IncidentRecords({ reports }: { reports: PreviewReport[] | null }) {
  const entries = reports ?? [];
  return (
    <section className="admin-review-page" aria-labelledby="incident-review-heading">
      <ReportReviewHeader
        detail="Review the event details reporters provided. A submission is not a verified incident."
        eyebrow="SUBMITTED EVENT DETAILS"
        title="Incident review"
      />
      <h2 className="admin-list-heading" id="incident-review-heading">
        Reports awaiting assessment <span>{reports ? reports.length : '—'}</span>
      </h2>
      {!reports ? (
        <p className="admin-empty-state">
          Report data is unavailable because the service is not connected.
        </p>
      ) : entries.length ? (
        <div className="admin-submission-list">
          {entries.map((report) => (
            <article className="admin-submission-card" key={report.reference}>
              <header className="admin-submission-header">
                <div>
                  <span className="admin-submission-reference">{report.reference}</span>
                  <h2>{report.category}</h2>
                </div>
                <span className="admin-review-status">Awaiting assessment</span>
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
              </dl>
            </article>
          ))}
        </div>
      ) : (
        <p className="admin-empty-state">No report records are available for assessment.</p>
      )}
    </section>
  );
}

export function VerificationReview({ reports }: { reports: PreviewReport[] | null }) {
  const entries = reports ?? [];
  return (
    <section className="admin-review-page" aria-labelledby="verification-heading">
      <ReportReviewHeader
        detail="Review the reported source type and record what still needs independent corroboration."
        eyebrow="SOURCE CONTEXT"
        title="Verification review"
      />
      <h2 className="admin-list-heading" id="verification-heading">
        Reports awaiting verification <span>{reports ? reports.length : '—'}</span>
      </h2>
      {!reports ? (
        <p className="admin-empty-state">
          Report data is unavailable because the service is not connected.
        </p>
      ) : entries.length ? (
        <div className="admin-submission-list">
          {entries.map((report) => (
            <article className="admin-submission-card" key={report.reference}>
              <header className="admin-submission-header">
                <div>
                  <span className="admin-submission-reference">{report.reference}</span>
                  <h2>{report.category}</h2>
                </div>
                <span className="admin-review-status">Not verified</span>
              </header>
              <dl className="admin-submission-fields">
                <div>
                  <dt>Source type</dt>
                  <dd>{report.sourceType || 'Not provided'}</dd>
                </div>
                <div>
                  <dt>Approximate event time</dt>
                  <dd>{eventTime(report)}</dd>
                </div>
                <div>
                  <dt>Broad area</dt>
                  <dd>{report.broadArea}</dd>
                </div>
                <div>
                  <dt>Supporting files</dt>
                  <dd>None collected</dd>
                </div>
              </dl>
              <p className="admin-review-caveat">
                A report count or source type does not establish that an event is verified.
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="admin-empty-state">No report records are available for verification.</p>
      )}
    </section>
  );
}
