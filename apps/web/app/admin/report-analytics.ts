import type { PreviewReport } from '@civicwatch/contracts';

function countBy(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]));
}

function formatReceivedDate(value: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Africa/Nairobi',
  }).formatToParts(new Date(value));
  const values = Object.fromEntries(parts.map(({ type, value: part }) => [type, part]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function getReportAnalytics(reports: PreviewReport[]) {
  return {
    categories: countBy(reports.map((report) => report.category)),
    areas: countBy(reports.map((report) => report.broadArea)),
    receivedDates: countBy(
      reports.map((report) => formatReceivedDate(report.receivedAt)),
    ).reverse(),
  };
}
