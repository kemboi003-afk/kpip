import { cookies } from 'next/headers';

export type PublicLocale = 'en' | 'sw';
export type PublicTheme = 'light' | 'dark';

export async function getPublicLocale(): Promise<PublicLocale> {
  const value = (await cookies()).get('civicwatch-language')?.value;
  return value === 'sw' ? 'sw' : 'en';
}

export async function getPublicTheme(): Promise<PublicTheme> {
  const value = (await cookies()).get('civicwatch-theme')?.value;
  return value === 'dark' ? 'dark' : 'light';
}
