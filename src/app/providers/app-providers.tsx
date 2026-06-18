'use client';

import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme';

// Client-side providers. Emotion SSR cache is handled one level up by
// AppRouterCacheProvider in the server layout, so this stays focused on
// theme + baseline (and the MobX store provider once it lands).
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
