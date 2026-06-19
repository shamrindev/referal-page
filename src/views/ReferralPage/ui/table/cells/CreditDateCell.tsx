'use client';

import { Typography } from '@mui/material';
import { tokens } from '@/shared/config/tokens';
import { useFormatter, useTranslations } from 'next-intl';
import { parseISODate, SHORT_DATE_FORMAT } from '@/shared/lib/date';

export function CreditDateCell({ iso }: { iso: string | null }) {
  const t = useTranslations('Referrals');
  const format = useFormatter();

  const date = iso ? parseISODate(iso) : null;
  if (!date) {
    return (
      <Typography sx={{ fontSize: 14, color: tokens.black.secondary }}>{t('none')}</Typography>
    );
  }

  return (
    <Typography sx={{ fontSize: 14, color: tokens.black.primary }}>
      {format.dateTime(date, SHORT_DATE_FORMAT)}
    </Typography>
  );
}
