import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { AdminNavigation } from './admin-navigation';

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="workspace-app admin-app task-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/admin" aria-label="CivicWatch administration">
          <span className="workspace-brand-mark" aria-hidden="true">
            <Image alt="" height={1024} src="/images/civicwatch-logo.png" width={1536} />
          </span>
          <span>
            <strong>CivicWatch</strong>
            <small>ADMINISTRATION</small>
          </span>
        </Link>
        <AdminNavigation />
        <Link className="workspace-home-link portal-switch-link" href="/workspace/report">
          Community reporting
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <span className="workspace-top-kicker">CIVICWATCH / ADMINISTRATION</span>
            <strong>Analyst workspace</strong>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
      </div>
    </div>
  );
}
