'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { PublicLocale } from '../public-locale';
import { getPublicCopy } from '../public-copy';

export function WorkspaceNavigation({ locale }: { locale: PublicLocale }) {
  const pathname = usePathname();
  const t = getPublicCopy(locale).workspace;
  const communityLinks = [
    { href: '/workspace/help', label: t.navHelp },
    { href: '/workspace/report', label: t.navReport },
    { href: '/workspace/learn', label: t.navLearn },
  ];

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
