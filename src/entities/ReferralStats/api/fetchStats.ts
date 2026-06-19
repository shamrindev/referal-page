import { mockRequest } from '@/shared/api/mockRequest';
import type { ReferralStats } from '../model/types';
import { statsSeed } from './stats.mock';

// Отклоняется с `ApiError`, когда включён тумблер сбоя (`?fail=stats`).
export function fetchReferralStats(): Promise<ReferralStats> {
  return mockRequest('stats', statsSeed);
}
