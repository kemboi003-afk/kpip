'use client';

import { useRouter } from 'next/navigation';
import type { ChangeEvent } from 'react';
import type { PublicLocale } from './public-locale';
import { publicCopy } from './public-copy';

export function LanguageSwitcher({ locale }: { locale: PublicLocale }) {
  const router = useRouter();
  const copy = publicCopy[locale];

  function changeLanguage(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.currentTarget.value === 'sw' ? 'sw' : 'en';
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `civicwatch-language=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    router.refresh();
  }

  return (
    <label className="public-language-switcher">
      <span className="public-language-label">{copy.language}</span>
      <select aria-label={copy.language} onChange={changeLanguage} value={locale}>
        <option value="en">English</option>
        <option value="sw">Kiswahili</option>
      </select>
    </label>
  );
}
