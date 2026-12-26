'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AdminNavigation() {
  const pathname = usePathname();
  const links = [
    { href: '/admin', label: 'Overview' },
    { href: '/admin/reports', label: 'Community reports' },
    { href: '/admin/analytics', label: 'Analytics' },
    { href: '/admin/incidents', label: 'Incident assessment' },
    { href: '/admin/verification', label: 'Verification review' },
  ];

  return (
    <nav className="workspace-nav admin-module-nav" aria-label="Analyst workflow">
      {links.map((item, index) => (
        <Link
          aria-current={pathname === item.href ? 'page' : undefined}
          className="workspace-nav-link"
          href={item.href}
          key={item.href}
        >
          <span className="workspace-nav-number">{String(index + 1).padStart(2, '0')}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
