const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Общий формат короткой даты (дд.мм.гг) для ячеек таблицы — один источник.
// `as const` сужает значения до литералов, которых ждёт форматтер next-intl.
export const SHORT_DATE_FORMAT = {
  day: '2-digit',
  month: '2-digit',
  year: '2-digit',
} as const;

// Безопасный разбор ISO: null для непарсящейся строки. Тип допускает любую строку,
// поэтому защищаемся от мусора с бэкенда — иначе Intl бросает «Invalid time value».
export function parseISODate(iso: string): Date | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

// Целые календарные дни между ISO-датой и `now`; будущие и невалидные даты дают 0.
export function daysAgo(fromISO: string, now: Date): number {
  const from = parseISODate(fromISO);
  if (!from) return 0;
  const diff = now.getTime() - from.getTime();
  return Math.max(0, Math.floor(diff / MS_PER_DAY));
}
