'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { useAsync, type AsyncResult } from '@/shared/lib/useAsync';
import { fetchReferralStats } from '../api/fetchStats';
import type { ReferralStats } from './types';

const ReferralStatsContext = createContext<AsyncResult<ReferralStats> | null>(null);

// Грузит сводку один раз и делится async-результатом, чтобы шапка, карточка
// статистики и инвайт-контролы тулбара читали один запрос, а не три.
export function ReferralStatsProvider({ children }: { children: ReactNode }) {
  const stats = useAsync(fetchReferralStats);
  return <ReferralStatsContext.Provider value={stats}>{children}</ReferralStatsContext.Provider>;
}

export function useReferralStats(): AsyncResult<ReferralStats> {
  const stats = useContext(ReferralStatsContext);
  if (stats === null) {
    throw new Error('useReferralStats must be used within <ReferralStatsProvider>.');
  }
  return stats;
}
