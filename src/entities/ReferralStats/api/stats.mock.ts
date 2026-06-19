import type { ReferralStats } from '../model/types';

// inviteLink читают элементы копирования / шеринга в тулбаре из этой же сводки.
export const statsSeed: ReferralStats = {
  totalEarned: 20000.2,
  balance: 148.2,
  walletBalance: 124.8,
  hold: { days: 45, current: 6.5, target: 23.4 },
  teamCount: 25,
  levels: [
    { level: 1, count: 13 },
    { level: 2, count: 13 },
  ],
  inviteLink: 'https://proriski.com/market?tool=spot_referral_a1b2c3',
};
