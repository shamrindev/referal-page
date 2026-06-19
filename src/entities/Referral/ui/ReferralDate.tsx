'use client';

import { Stack, Typography } from '@mui/material';
import { useFormatter, useTranslations } from 'next-intl';
import { tokens } from '@/shared/config/tokens';
import { daysAgo } from '../lib/derive';

export function ReferralDate({
  iso,
  now,
  align = 'left',
}: {
  iso: string;
  now: Date;
  align?: 'left' | 'right';
}) {
  const t = useTranslations('Referrals');
  const format = useFormatter();
  const days = daysAgo(iso, now);

  return (
    <Stack spacing={0.25} sx={{ alignItems: align === 'right' ? 'flex-end' : 'flex-start' }}>
      <Typography sx={{ fontSize: 14, color: tokens.black.primary }}>
        {format.dateTime(new Date(iso), { day: '2-digit', month: '2-digit', year: '2-digit' })}
      </Typography>
      <Typography sx={{ fontSize: 12, color: tokens.grey.icon, whiteSpace: 'nowrap' }}>
        {days === 0 ? t('today') : t('daysAgo', { n: days })}
      </Typography>
    </Stack>
  );
}
