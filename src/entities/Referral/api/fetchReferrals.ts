import { mockRequest } from '@/shared/api/mockRequest';
import type { Referral } from '../model/types';
import { referralsSeed } from './referrals.mock';

// Отклоняется с `ApiError`, когда включён тумблер сбоя (`?fail=referrals`).
export function fetchReferrals(): Promise<Referral[]> {
  return mockRequest('referrals', referralsSeed);
}
