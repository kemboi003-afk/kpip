import { DashboardPanel } from './dashboard-panel';
import { getPublicLocale } from '../public-locale';

export default async function WorkspaceHomePage() {
  const locale = await getPublicLocale();
  return <DashboardPanel locale={locale} />;
}
