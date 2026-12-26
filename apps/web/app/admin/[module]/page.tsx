import { notFound, redirect } from 'next/navigation';
import { AdminAnalytics } from '../admin-analytics';
import { IncidentRecords, VerificationReview } from '../admin-record-views';
import { getCommunityReports } from '../community-reports';
import { ReportQueuePreview } from '../report-queue-preview';
import { workspaceModules } from '../modules';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...workspaceModules.map(({ slug }) => ({ module: slug })), { module: 'analytics' }];
}

export default async function AdminModulePage({ params }: { params: Promise<{ module: string }> }) {
  if (process.env.VERCEL_ENV === 'production') redirect('/admin/login');

  const { module } = await params;
  if (module === 'maps' || module === 'analytics') return <AdminAnalytics />;
  if (module === 'reports') return <ReportQueuePreview />;

  const reports = await getCommunityReports();
  if (module === 'incidents') return <IncidentRecords reports={reports} />;
  if (module === 'verification') return <VerificationReview reports={reports} />;

  notFound();
}
