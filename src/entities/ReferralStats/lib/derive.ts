import type { HoldStat } from '../model/types';

// Прогресс HOLD в округлённых процентах; 0, если цель неположительна.
export function holdPercent(hold: HoldStat): number {
  if (hold.target <= 0) return 0;
  return Math.round((hold.current / hold.target) * 100);
}

// Значение прогресс-бара уровня относительно наибольшего количества по уровням.
export function levelShare(count: number, max: number): number {
  if (max <= 0) return 0;
  return Math.round((count / max) * 100);
}
