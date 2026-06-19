'use client';

import { SearchOffRounded } from '@mui/icons-material';
import { tokens } from '@/shared/config/tokens';
import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useReferralsStore } from '@/entities/Referral';
import { EmptyState } from '@/shared/ui/EmptyState';

export function ReferralsEmptyState() {
  const t = useTranslations('Referrals');
  const store = useReferralsStore();

  return (
    <EmptyState
      icon={<SearchOffRounded sx={{ fontSize: 48, color: tokens.grey.dark }} />}
      title={t('emptyTitle')}
      description={t('emptyDescription')}
      action={
        <Button onClick={store.resetFilters} sx={{ color: tokens.green.primary, fontWeight: 600 }}>
          {t('reset')}
        </Button>
      }
    />
  );
}
