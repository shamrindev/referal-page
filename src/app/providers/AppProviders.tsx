'use client';

import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { ReferralStoreProvider } from '@/entities/Referral';
import { ReferralStatsProvider } from '@/entities/ReferralStats';
import { theme } from './theme';

// SSR-кэш Emotion поднят уровнем выше (AppRouterCacheProvider в серверном
// layout), поэтому здесь остаются только тема, baseline и сторы данных.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ReferralStatsProvider>
        <ReferralStoreProvider>{children}</ReferralStoreProvider>
      </ReferralStatsProvider>
    </ThemeProvider>
  );
}
