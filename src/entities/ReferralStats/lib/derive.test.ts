import { describe, expect, it } from 'vitest';
import { holdPercent, levelShare } from './derive';

describe('вычисления статистики', () => {
  it('округляет процент HOLD', () => {
    expect(holdPercent({ days: 45, current: 6.5, target: 23.4 })).toBe(28);
  });

  it('возвращает 0, когда цель HOLD равна нулю', () => {
    expect(holdPercent({ days: 0, current: 0, target: 0 })).toBe(0);
  });

  it('вычисляет долю линии относительно наибольшей', () => {
    expect(levelShare(13, 13)).toBe(100);
    expect(levelShare(0, 13)).toBe(0);
  });
});
