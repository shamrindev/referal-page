'use client';

import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme';

// Только глобальные, общие для всех страниц провайдеры: тема + baseline.
// SSR-кэш Emotion и i18n подняты в серверный layout. Сторы данных НЕ держим здесь —
// они скоупятся к своей странице (см. ReferralPage), иначе каждый роут инстанцировал
// бы все сторы и тянул бы их запросы, даже если они ему не нужны.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
