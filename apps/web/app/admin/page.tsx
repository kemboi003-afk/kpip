import { redirect } from 'next/navigation';
import { AdminOverview } from './admin-overview';

export default function AdminHomePage() {
  if (process.env.VERCEL_ENV === 'production') redirect('/admin/login');
  return <AdminOverview />;
}
