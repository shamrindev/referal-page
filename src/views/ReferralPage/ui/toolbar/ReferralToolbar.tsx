'use client';

import { Box, Divider, Stack, Typography } from '@mui/material';
import { tokens } from '@/shared/config/tokens';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { ActionStatusFilter } from './ActionStatusFilter';
import { InviteLinkField } from './InviteLinkField';
import { NamedInviteButton } from './NamedInviteButton';
import { PaymentStatusFilter } from './PaymentStatusFilter';
import { SearchField } from './SearchField';
import { ShareButtons } from './ShareButtons';
import { SortControl } from './SortControl';

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack spacing={1}>
      <Typography variant="statLabel">{label}</Typography>
      {children}
    </Stack>
  );
}

// Скрыт, когда кластер складывается вертикально на узких экранах.
function ClusterDivider() {
  return (
    <Divider
      orientation="vertical"
      flexItem
      sx={{ display: { xs: 'none', sm: 'block' }, borderColor: 'divider' }}
    />
  );
}

export function ReferralToolbar() {
  const t = useTranslations('Referrals');

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { md: 'center' } }}
      >
        <Typography variant="h4" sx={{ color: tokens.black.primary, whiteSpace: 'nowrap' }}>
          {t('heading')}
        </Typography>
        <Box sx={{ width: '100%', maxWidth: { md: 562 } }}>
          <SearchField />
        </Box>
      </Stack>

      {/* Действия с приглашением (слева) и фильтры/сортировка (справа). Когда
          ширины не хватает, кластер фильтров переносится целиком на новую строку,
          а не разбивается по элементам. */}
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        spacing={{ xs: 2.5, lg: 3 }}
        useFlexGap
        sx={{ flexWrap: 'wrap', justifyContent: 'space-between', alignItems: { lg: 'flex-end' } }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 2.5, sm: 3 }}
          useFlexGap
          sx={{ alignItems: { sm: 'flex-end' }, flexWrap: 'wrap' }}
        >
          <Group label={t('copyLinkLabel')}>
            <InviteLinkField />
          </Group>
          <ClusterDivider />
          <Group label={t('shareLabel')}>
            <ShareButtons />
          </Group>
          <ClusterDivider />
          <Group label={t('createLabel')}>
            <NamedInviteButton />
          </Group>
        </Stack>

        <Stack
          direction="row"
          spacing={1.5}
          useFlexGap
          sx={{ alignItems: 'center', flexWrap: 'wrap' }}
        >
          <ActionStatusFilter />
          <PaymentStatusFilter />
          <SortControl />
        </Stack>
      </Stack>
    </Stack>
  );
}
