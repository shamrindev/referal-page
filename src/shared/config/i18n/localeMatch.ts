import { hasLocale } from 'next-intl';
import { routing, type AppLocale } from './routing';

// Конвенциональное имя cookie next-intl для сохранённой локали.
export const LOCALE_COOKIE = 'NEXT_LOCALE';

// Приоритет: валидная cookie → лучшее совпадение по `Accept-Language` →
// локаль по умолчанию. Функция чистая, без серверных API.
export function pickLocale(
  cookieValue: string | undefined,
  acceptLanguage: string | null,
): AppLocale {
  if (hasLocale(routing.locales, cookieValue)) return cookieValue;
  return detectFromAcceptLanguage(acceptLanguage) ?? routing.defaultLocale;
}

function detectFromAcceptLanguage(header: string | null): AppLocale | undefined {
  if (!header) return undefined;
  // Напр. "ru-RU,ru;q=0.9, en; q=0.8" -> базовые языки по убыванию q-веса.
  // Допускаются пробелы вокруг ';' и 'q=' (OWS из RFC 7231).
  const ranked = header
    .split(',')
    .map((part) => {
      const segments = part.split(';');
      const base = (segments[0] ?? '').split('-')[0]?.trim().toLowerCase() ?? '';
      const qSegment = segments.slice(1).find((s) => s.trim().startsWith('q='));
      const parsed = qSegment ? Number(qSegment.trim().slice(2)) : 1;
      // Некорректный q -> 0; обрезаем в диапазон RFC 0..1.
      const q = Number.isNaN(parsed) ? 0 : Math.min(1, Math.max(0, parsed));
      return { base, q };
    })
    // Побеждает больший q-вес; при равенстве сохраняется порядок из заголовка
    // (Array.sort стабильна с ES2019) — это правило RFC «первый в списке выигрывает».
    .sort((a, b) => b.q - a.q);

  for (const { base } of ranked) {
    if (hasLocale(routing.locales, base)) return base;
  }
  return undefined;
}
