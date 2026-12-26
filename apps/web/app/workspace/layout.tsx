import Link from 'next/link';
import type { ReactNode } from 'react';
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
        </header>
        <main className="workspace-content">{children}</main>
        <footer className="workspace-footer">
          <span>PEOPLE · DIGNITY · POSSIBILITY</span>
        </footer>
      </div>
    </div>
  );
}
