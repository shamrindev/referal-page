import { describe, expect, it } from 'vitest';
import { daysAgo, parseISODate } from './date';

describe('daysAgo', () => {
  const now = new Date('2026-06-18T10:00:00Z');

  it('считает полные календарные дни с указанной даты', () => {
    expect(daysAgo('2026-06-15', now)).toBe(3);
    expect(daysAgo('2026-05-26', now)).toBe(23);
  });

  it('равен 0 для сегодняшней даты', () => {
    expect(daysAgo('2026-06-18', now)).toBe(0);
  });

  it('ограничивает будущие даты нулём', () => {
    expect(daysAgo('2026-07-01', now)).toBe(0);
  });

  it('возвращает 0 (а не NaN) для невалидной даты', () => {
    expect(daysAgo('не дата', now)).toBe(0);
  });
});

describe('parseISODate', () => {
  it('разбирает валидную ISO-дату', () => {
    expect(parseISODate('2026-06-15')?.getTime()).toBe(new Date('2026-06-15').getTime());
  });

  it('возвращает null для непарсящейся строки', () => {
    expect(parseISODate('не дата')).toBeNull();
    expect(parseISODate('')).toBeNull();
  });
});
