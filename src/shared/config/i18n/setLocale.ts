'use server';

import { hasLocale } from 'next-intl';
import { cookies } from 'next/headers';
import { LOCALE_COOKIE } from './localeMatch';
import { routing, type AppLocale } from './routing';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export async function setLocale(locale: AppLocale): Promise<void> {
  // Сохраняем только известную локаль (тот же предикат, что и в pickLocale).
  if (!hasLocale(routing.locales, locale)) return;

  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: ONE_YEAR_SECONDS,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}
