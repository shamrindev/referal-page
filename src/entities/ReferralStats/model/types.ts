export interface LevelStat {
  level: 1 | 2;
  count: number;
}

export interface HoldStat {
  days: number;
  current: number;
  target: number;
}

export interface ReferralStats {
  /** «Вы заработали всего». */
  totalEarned: number;
  /** «Баланс». */
  balance: number;
  /** Баланс кошелька в шапке. */
  walletBalance: number;
  hold: HoldStat;
  /** «+25 Команда». */
  teamCount: number;
  /** Прирост по линиям («1 уровень +13»). */
  levels: LevelStat[];
  inviteLink: string;
}
