import { notFound } from 'next/navigation';
import { getCommunityReports } from '../community-reports';
import { AdminAnalytics } from '../admin-analytics';
import { IncidentRecords, VerificationReview } from '../admin-record-views';
import { ReportQueuePreview } from '../report-queue-preview';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { module: 'reports' },
    { module: 'analytics' },
    { module: 'incidents' },
    { module: 'verification' },
  ];
}

export default async function AdminModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  if (module === 'reports') return <ReportQueuePreview />;
  if (module === 'analytics') return <AdminAnalytics />;

  const reports = await getCommunityReports();
  if (!reports) return null;
  if (module === 'incidents') return <IncidentRecords reports={reports} />;
  if (module === 'verification') return <VerificationReview reports={reports} />;
  notFound();
}
