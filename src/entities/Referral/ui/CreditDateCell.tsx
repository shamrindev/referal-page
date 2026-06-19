'use client';

import { Typography } from '@mui/material';
import { tokens } from '@/shared/config/tokens';
import { useFormatter, useTranslations } from 'next-intl';

export function CreditDateCell({ iso }: { iso: string | null }) {
  const t = useTranslations('Referrals');
  const format = useFormatter();

  if (!iso) {
    return <Typography sx={{ fontSize: 14, color: tokens.black.secondary }}>{t('none')}</Typography>;
  }

  return (
    <Typography sx={{ fontSize: 14, color: tokens.black.primary }}>
      {format.dateTime(new Date(iso), { day: '2-digit', month: '2-digit', year: '2-digit' })}
    </Typography>
  );
}
