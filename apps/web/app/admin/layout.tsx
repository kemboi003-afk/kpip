import Link from 'next/link';
import type { ReactNode } from 'react';
import { ApiConnection } from '../components/api-connection';
import { workspaceModules } from './modules';
import { AdminNavigation } from './admin-navigation';

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="workspace-app admin-app task-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/admin" aria-label="CivicWatch admin preview">
          <span className="workspace-brand-mark" aria-hidden="true">
            C
          </span>
          <span>
            <strong>CivicWatch</strong>
            <small>ADMIN PREVIEW</small>
          </span>
        </Link>
        <AdminNavigation />
        <Link className="workspace-home-link portal-switch-link" href="/workspace">
          Community preview
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <span className="workspace-top-kicker">CIVICWATCH / ADMINISTRATION</span>
            <strong>Analyst workspace</strong>
          </div>
          <span className="preview-pill admin-preview-pill">
            <i /> Preview mode / no live data
          </span>
          <ApiConnection />
        </header>
        <main className="workspace-content">{children}</main>
        <footer className="workspace-footer">
          <span>ANALYST WORKSPACE / PREVIEW ONLY</span>
          <span>
            Session previews only · no live records or administrative actions are connected
          </span>
          <details className="photo-credits workspace-photo-credits">
            <summary>Photo credits</summary>
            <div>
              {workspaceModules.map((module) => (
                <span key={module.slug}>
                  {module.title}:{' '}
                  <a href={module.photo.sourceUrl} target="_blank" rel="noreferrer">
                    {module.photo.creator}
                  </a>
                  {' / '}
                  <a href={module.photo.licenseUrl} target="_blank" rel="noreferrer">
                    {module.photo.license}
                  </a>
                  {' / '}
                </span>
              ))}
            </div>
          </details>
        </footer>
      </div>
    </div>
  );
}
