import { cookies, headers } from 'next/headers';
import { LOCALE_COOKIE, pickLocale } from './localeMatch';
import { type AppLocale } from './routing';

// `cookies()`/`headers()` в Next 16 асинхронны и переводят роут в динамический
// рендеринг — здесь это ожидаемо.
export async function resolveLocale(): Promise<AppLocale> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  return pickLocale(cookieStore.get(LOCALE_COOKIE)?.value, headerStore.get('accept-language'));
}
