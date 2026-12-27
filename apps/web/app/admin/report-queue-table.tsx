'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { PreviewReport } from '@civicwatch/contracts';

function formatReceivedAt(value: string): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(value));
}

export function ReportQueueTable({ reports }: { reports: PreviewReport[] }) {
  const [query, setQuery] = useState('');
  const filteredReports = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return reports.filter((report) =>
      [report.reference, report.category, report.broadArea, report.description, report.sourceType]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query, reports]);

  return (
    <>
      <div className="admin-queue-toolbar">
        <label>
          <span>Find a submission</span>
          <input
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search category, area or reference"
            type="search"
            value={query}
          />
        </label>
        <span className="admin-queue-count" aria-live="polite">
          {filteredReports.length} shown <span aria-hidden="true">/</span> {reports.length} total
        </span>
      </div>

      {filteredReports.length ? (
        <div className="admin-submission-list">
          {filteredReports.map((report) => (
            <article className="admin-submission-card" key={report.reference}>
              <header className="admin-submission-header">
                <div>
                  <span className="admin-submission-reference">{report.reference}</span>
                  <h2>{report.category}</h2>
                </div>
                <span className="admin-review-status">Needs review</span>
              </header>
              <p className="admin-submission-description">{report.description}</p>
              <dl className="admin-submission-fields">
                <div>
                  <dt>Approximate event time</dt>
                  <dd>
                    {report.approximateDate || 'Not provided'}
                    {report.approximateTime ? ` · ${report.approximateTime}` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Broad area</dt>
                  <dd>{report.broadArea}</dd>
                </div>
                <div>
                  <dt>Source type</dt>
                  <dd>{report.sourceType || 'Not provided'}</dd>
                </div>
                <div>
                  <dt>Received</dt>
                  <dd>{formatReceivedAt(report.receivedAt)}</dd>
                </div>
              </dl>
              <Link className="admin-review-link" href={`/admin/review#report-${report.reference}`}>
                Open review <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="admin-queue-empty">
          {query ? 'No submissions match this search.' : 'No community reports are available.'}
        </p>
      )}
    </>
  );
}
