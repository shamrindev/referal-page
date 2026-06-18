import { describe, expect, it } from 'vitest';
import { formatMoney } from './format';

describe('formatMoney', () => {
  it('форматирует с префиксом $, пробелом-разделителем тысяч и 2 знаками после запятой', () => {
    expect(formatMoney(20000.2)).toBe('$20 000.20');
  });

  it('форматирует суммы меньше 1000 без разделителя', () => {
    expect(formatMoney(148.2)).toBe('$148.20');
    expect(formatMoney(6.5)).toBe('$6.50');
  });

  it('группирует миллионы', () => {
    expect(formatMoney(1234567.89)).toBe('$1 234 567.89');
  });

  it('обрабатывает ноль', () => {
    expect(formatMoney(0)).toBe('$0.00');
  });
});
