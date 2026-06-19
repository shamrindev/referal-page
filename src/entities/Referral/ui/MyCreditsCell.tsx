'use client';

import { Divider, Stack, Typography } from '@mui/material';
import { tokens } from '@/shared/config/tokens';
import { useTranslations } from 'next-intl';

export function MyCreditsCell({ percent, amount }: { percent: number; amount: number }) {
  const t = useTranslations('Referrals');

  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
      <Typography
        sx={{
          fontSize: 14,
          color: tokens.black.primary,
          whiteSpace: 'nowrap',
          minWidth: 36,
        }}
      >
        {t('percent', { value: String(percent) })}
      </Typography>
      <Divider orientation="vertical" flexItem role="presentation" sx={{ my: 0.5 }} />
      <Typography sx={{ fontSize: 14, color: tokens.black.primary, whiteSpace: 'nowrap' }}>
        {t('perMonth', { value: String(amount) })}
      </Typography>
    </Stack>
  );
}
