import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './task-first-theme.css';

export const metadata: Metadata = {
  title: 'CivicWatch | Community Safety & Peacebuilding',
  description:
    'A development preview for community reporting, first-aid learning, and help resources.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
