import Link from 'next/link';
import type { ReactNode } from 'react';
import { workspaceModules } from './modules';

export default function WorkspaceLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="workspace-app">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/" aria-label="KPIP home">
          <span className="workspace-brand-mark" aria-hidden="true">
            K
          </span>
          <span>
            <strong>KPIP</strong>
            <small>PEACE INTELLIGENCE</small>
          </span>
        </Link>
        <div className="workspace-side-label">PLATFORM MODULES</div>
        <nav className="workspace-nav" aria-label="Platform modules">
          {workspaceModules.map((module, index) => (
            <Link
              className="workspace-nav-link"
              href={`/workspace/${module.slug}`}
              key={module.slug}
            >
              <span className="workspace-nav-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{module.shortName}</span>
            </Link>
          ))}
        </nav>
        <Link className="workspace-home-link" href="/">
          ← Back to KPIP home
        </Link>
      </aside>
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <span className="workspace-top-kicker">KENYA PEACE INTELLIGENCE PLATFORM</span>
            <strong>Platform workspace</strong>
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
