import Link from 'next/link';
import type { ReactNode } from 'react';
import { workspaceModules } from '../admin/modules';
import { WorkspaceNavigation } from './workspace-navigation';

export default function WorkspaceLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="workspace-app task-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/" aria-label="CivicWatch home">
          <span className="workspace-brand-mark" aria-hidden="true">
            C
          </span>
          <span>
            <strong>CivicWatch</strong>
            <small>COMMUNITY SUPPORT</small>
          </span>
        </Link>
        <div className="workspace-side-label">COMMUNITY</div>
        <WorkspaceNavigation />
        <Link className="workspace-home-link" href="/">
          ← Back to CivicWatch home
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <span className="workspace-top-kicker">CIVICWATCH · COMMUNITY SAFETY</span>
            <strong>Community services</strong>
          </div>
          <span className="preview-pill">
            <i /> Illustrative preview · no live data
          </span>
        </header>
        <main className="workspace-content">{children}</main>
        <footer className="workspace-footer">
          <span>PEOPLE · DIGNITY · POSSIBILITY</span>
          <span>Prototype screens · no records are stored or submitted</span>
          <details className="photo-credits workspace-photo-credits">
            <summary>Photo credits</summary>
            <div>
              {workspaceModules.map((module) => (
                <span key={module.slug}>
                  {module.title}:{' '}
                  <a href={module.photo.sourceUrl} target="_blank" rel="noreferrer">
                    {module.photo.creator}
                  </a>
                  {' · '}
                  <a href={module.photo.licenseUrl} target="_blank" rel="noreferrer">
                    {module.photo.license}
                  </a>
                  {' · '}
                </span>
              ))}
            </div>
          </details>
        </footer>
      </div>
    </div>
  );
}
