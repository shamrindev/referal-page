import { describe, expect, it } from 'vitest';
import { pickLocale } from './localeMatch';

describe('pickLocale', () => {
  it('предпочитает валидный cookie заголовку', () => {
    expect(pickLocale('en', 'ru-RU,ru;q=0.9')).toBe('en');
  });

  it('откатывается к Accept-Language, когда cookie отсутствует', () => {
    expect(pickLocale(undefined, 'en-US,en;q=0.9')).toBe('en');
  });

  it('игнорирует невалидный cookie и использует заголовок', () => {
    expect(pickLocale('de', 'en-GB,en;q=0.8')).toBe('en');
  });

  it('учитывает q-веса при ранжировании языков', () => {
    expect(pickLocale(undefined, 'en;q=0.3, ru;q=0.9')).toBe('ru');
  });

  it('откатывается к локали по умолчанию, когда ничего не совпадает', () => {
    expect(pickLocale(undefined, 'fr-FR,de;q=0.8')).toBe('ru');
  });

  it('откатывается к локали по умолчанию, когда заголовок отсутствует', () => {
    expect(pickLocale(undefined, null)).toBe('ru');
  });

  it('допускает пробелы вокруг параметра q', () => {
    expect(pickLocale(undefined, 'en; q=0.3, ru; q=0.9')).toBe('ru');
  });

  it('ограничивает выходящие за диапазон q-значения при ранжировании', () => {
    // У ru недопустимый q=2; после обрезки до 1 он всё равно обходит en с 0.9.
    expect(pickLocale(undefined, 'en;q=0.9, ru;q=2')).toBe('ru');
  });

  it('обрабатывает пустую строку заголовка', () => {
    expect(pickLocale(undefined, '')).toBe('ru');
  });

  it('разрешает ничьи при равных q по порядку в заголовке (стабильная сортировка)', () => {
    // У обоих по умолчанию q=1; побеждает язык, указанный первым.
    expect(pickLocale(undefined, 'en,ru')).toBe('en');
    expect(pickLocale(undefined, 'ru,en')).toBe('ru');
  });
});
