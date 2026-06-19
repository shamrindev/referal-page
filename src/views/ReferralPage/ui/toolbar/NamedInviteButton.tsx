'use client';

import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';

// Действие-заглушка в этом моке.
export function NamedInviteButton() {
  const t = useTranslations('Referrals');
  return <Button variant="pill">{t('namedInvite')}</Button>;
}
