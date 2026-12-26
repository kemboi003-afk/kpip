'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const communityLinks = [
  { href: '/workspace/help', label: 'Get urgent help' },
  { href: '/workspace/report', label: 'Report a concern' },
  { href: '/workspace/learn', label: 'Learn & prepare' },
];

export function WorkspaceNavigation() {
  const pathname = usePathname();

  return (
    <nav className="workspace-nav" aria-label="Community services">
      {communityLinks.map(({ href, label }) => (
        <Link
          aria-current={pathname === href ? 'page' : undefined}
          className="workspace-nav-link"
          href={href}
          key={href}
        >
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
