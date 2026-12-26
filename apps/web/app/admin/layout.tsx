import Link from 'next/link';
import type { ReactNode } from 'react';
import { AdminNavigation } from './admin-navigation';

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="workspace-app admin-app task-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/admin" aria-label="CivicWatch administration">
          <span className="workspace-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="16.5" />
              <path d="m25.8 12.5-4.2 10.1-10.1 4.9 4.1-10.4 10.2-4.6Z" />
              <path d="m17 23 4.6-4.4" />
            </svg>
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
