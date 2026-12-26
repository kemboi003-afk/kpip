'use client';

import { useMemo, useState } from 'react';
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

    return reports.filter((report) => {
      const searchable = [
        report.reference,
        report.category,
        report.broadArea,
        report.description,
        report.sourceType,
      ]
        .join(' ')
        .toLowerCase();

      return !normalizedQuery || searchable.includes(normalizedQuery);
    });
  }, [query, reports]);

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
                <th scope="col">Event date / time</th>
                <th scope="col">Broad area</th>
                <th scope="col">Description</th>
                <th scope="col">Source</th>
                <th scope="col">Received</th>
                <th scope="col">Review state</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.reference}>
                  <th scope="row">{report.reference}</th>
                  <td>{report.category}</td>
                  <td>
                    {report.approximateDate || 'Date not provided'}
                    {report.approximateTime
                      ? ` · ${report.approximateTime}`
                      : ' · time not provided'}
                  </td>
                  <td>{report.broadArea}</td>
                  <td className="admin-queue-description">{report.description}</td>
                  <td>{report.sourceType || 'Not provided'}</td>
                  <td>{formatReceivedAt(report.receivedAt)}</td>
                  <td>
                    <span className="queue-stage">Received</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-queue-empty">
          {query
            ? 'No submitted reports match this search.'
            : 'No community reports have been submitted.'}
        </p>
      )}
    </>
  );
}
