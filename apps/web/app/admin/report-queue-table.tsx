'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { PreviewReport } from '@civicwatch/contracts';

type ReportState = 'all' | 'synthetic' | 'session';

export function ReportQueueTable({ reports }: { reports: PreviewReport[] }) {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<ReportState>('all');

  const filteredReports = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesState =
        state === 'all' ||
        (state === 'synthetic' && report.origin === 'Synthetic example') ||
        (state === 'session' && report.origin === 'Development API memory');
      const searchable = [
        report.reference,
        report.category,
        report.broadArea,
        report.description,
        report.sourceType,
      ]
        .join(' ')
        .toLowerCase();

      return matchesState && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [query, reports, state]);

  return (
    <>
      <div className="admin-queue-toolbar">
        <label>
          <span>Search reports</span>
          <input
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Reference, category or area"
            type="search"
            value={query}
          />
        </label>
        <label>
          <span>Review state</span>
          <select
            onChange={(event) => setState(event.currentTarget.value as ReportState)}
            value={state}
          >
            <option value="all">All previews</option>
            <option value="synthetic">Synthetic examples</option>
            <option value="session">Needs review</option>
          </select>
        </label>
        <span className="admin-queue-count" aria-live="polite">
          {filteredReports.length} of {reports.length} reports
        </span>
      </div>

      {filteredReports.length > 0 ? (
        <div className="admin-queue-table-wrap">
          <table className="admin-queue-table">
            <thead>
              <tr>
                <th scope="col">Reference</th>
                <th scope="col">Category</th>
                <th scope="col">Approx. date</th>
                <th scope="col">Broad area</th>
                <th scope="col">Description</th>
                <th scope="col">Source</th>
                <th scope="col">State</th>
                <th scope="col">Review</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.reference}>
                  <th scope="row">{report.reference}</th>
                  <td>{report.category}</td>
                  <td>{report.approximateDate || 'Not provided'}</td>
                  <td>{report.broadArea}</td>
                  <td className="admin-queue-description">{report.description}</td>
                  <td>{report.sourceType || 'Not provided'}</td>
                  <td>
                    <span
                      className={
                        report.origin === 'Synthetic example'
                          ? 'queue-stage queue-stage-new'
                          : 'queue-stage'
                      }
                    >
                      {report.origin === 'Synthetic example' ? 'Synthetic example' : 'Needs review'}
                    </span>
                  </td>
                  <td>
                    <Link className="queue-review-link" href="/admin/incidents">
                      Open workflow
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-queue-empty">No reports match the current filters.</p>
      )}
    </>
  );
}
