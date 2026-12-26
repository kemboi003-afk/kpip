import { notFound, redirect } from 'next/navigation';
import { AdminAnalytics } from '../admin-analytics';
import { ReviewRecords } from '../admin-record-views';
import { getCommunityReports } from '../community-reports';
import { ReportQueuePreview } from '../report-queue-preview';
import { workspaceModules } from '../modules';

export const dynamicParams = false;

export function generateStaticParams() {
  return workspaceModules.map(({ slug }) => ({ module: slug }));
}

export default async function AdminModulePage({ params }: { params: Promise<{ module: string }> }) {
  if (process.env.VERCEL_ENV === 'production') redirect('/admin/login');

  const { module } = await params;
  if (module === 'maps') return <AdminAnalytics />;
  if (module === 'reports') return <ReportQueuePreview />;

  if (module === 'review') return <ReviewRecords reports={await getCommunityReports()} />;

  notFound();
}
