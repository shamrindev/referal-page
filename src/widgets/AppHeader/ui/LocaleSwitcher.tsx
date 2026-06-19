'use client';

import { useTransition } from 'react';
import { tokens } from '@/shared/config/tokens';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { setLocale } from '@/shared/config/i18n/setLocale';
import { routing, type AppLocale } from '@/shared/config/i18n/routing';

/** Сохраняет выбор языка в cookie и обновляет страницу без изменения URL. */
export function LocaleSwitcher() {
  const active = useLocale();
  const t = useTranslations('Header');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (_event: React.MouseEvent<HTMLElement>, next: AppLocale | null) => {
    if (!next || next === active) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  };

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={active}
      onChange={handleChange}
      disabled={isPending}
      aria-label={t('language')}
      sx={{
        '& .MuiToggleButton-root': {
          px: 1.25,
          py: 0.25,
          fontSize: 12,
          fontWeight: 600,
          textTransform: 'uppercase',
          color: tokens.black.secondary,
          borderColor: 'divider',
        },
        '& .Mui-selected': {
          color: tokens.green.primary,
          bgcolor: 'action.selected',
        },
      }}
    >
      {routing.locales.map((loc) => (
        <ToggleButton key={loc} value={loc}>
          {loc}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
