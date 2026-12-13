'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { workspaceModules } from './modules';

export function AdminNavigation() {
  const pathname = usePathname();

  return (
    <>
      <nav className="workspace-nav workspace-quick-nav" aria-label="Admin overview">
        <Link
          aria-current={
            pathname === '/admin' || pathname === '/admin/dashboard' ? 'page' : undefined
          }
          className="workspace-nav-link"
          href="/admin"
        >
          <span>Overview</span>
        </Link>
      </nav>
      <div className="workspace-side-label admin-modules-label">COMMUNITY DATA WORKFLOW</div>
      <nav className="workspace-nav admin-module-nav" aria-label="Community data workflow">
        {workspaceModules.map((module, index) => {
          const href = `/admin/${module.slug}`;
          return (
            <Link
              aria-current={pathname === href ? 'page' : undefined}
              className="workspace-nav-link"
              href={href}
              key={module.slug}
            >
              <span className="workspace-nav-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{module.shortName}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
