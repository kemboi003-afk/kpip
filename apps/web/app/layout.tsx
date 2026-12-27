import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './task-first-theme.css';
import { getPublicLocale, getPublicTheme } from './public-locale';

export const metadata: Metadata = {
  title: 'CivicWatch | Community Safety & Peacebuilding',
  description:
    'A development preview for community reporting, first-aid learning, and help resources.',
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getPublicLocale();
  const theme = await getPublicTheme();

  return (
    <html data-theme={theme} lang={locale}>
      <body>{children}</body>
    </html>
  );
}
