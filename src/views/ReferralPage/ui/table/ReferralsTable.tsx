'use client';

import { useCallback, useState } from 'react';
import { tokens } from '@/shared/config/tokens';
import { ErrorOutlineRounded } from '@mui/icons-material';
import { Box, Stack, useMediaQuery } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { observer } from 'mobx-react-lite';
import { useNow, useTranslations } from 'next-intl';
import { useReferralsStore } from '@/entities/Referral';
import { FIXED_SHELL_MEDIA, FIXED_SHELL_QUERY } from '@/shared/config/layout';
import { ErrorState } from '@/shared/ui/ErrorState';
import { ReferralCard, ReferralCardSkeleton } from './ReferralCard';
import { useReferralColumns } from './useReferralColumns';
import { ReferralsEmptyState } from './ReferralsEmptyState';
import { ShareInviteDialog } from './ShareInviteDialog';

// Вся подгонка DataGrid под Figma живёт в теме (`components.MuiDataGrid`). Здесь
// остаётся только то, что специфично для этого экрана: данные и адаптивная высота.
export const ReferralsTable = observer(function ReferralsTable() {
  const t = useTranslations('Referrals');
  const store = useReferralsStore();
  const now = useNow();
  const [shareOpen, setShareOpen] = useState(false);
  const openShare = useCallback(() => setShareOpen(true), []);
  const closeShare = useCallback(() => setShareOpen(false), []);
  const columns = useReferralColumns(now, openShare);
  // Внутри shell фиксированной высоты грид заполняет область и скроллит тело;
  // иначе растёт по контенту и страница скроллится сама (короткое окно).
  const fixedShell = useMediaQuery(FIXED_SHELL_QUERY, { noSsr: true });

  // Хуки выше вызываются безусловно, до любого раннего return (Rules of Hooks).
  if (store.isError) {
    return (
      <ErrorState
        icon={<ErrorOutlineRounded sx={{ fontSize: 44, color: tokens.grey.dark }} />}
        title={t('errorTitle')}
        description={t('errorDescription')}
        onRetry={store.reload}
        retryLabel={t('retry')}
      />
    );
  }

  if (store.isEmpty) {
    return <ReferralsEmptyState />;
  }

  const loading = store.isLoading;
  const items = store.visibleItems;

  return (
    <>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          minHeight: 0,
          [FIXED_SHELL_MEDIA]: { flex: 1 },
        }}
      >
        <DataGrid
          rows={items}
          columns={columns}
          loading={loading}
          aria-label={t('tableAria')}
          autoHeight={!fixedShell}
          sx={fixedShell ? { flex: 1, minHeight: 0 } : undefined}
        />
      </Box>

      <Stack spacing={1.5} sx={{ display: { xs: 'flex', md: 'none' } }}>
        {loading
          ? Array.from({ length: 4 }, (_, index) => <ReferralCardSkeleton key={index} />)
          : items.map((referral) => (
              <ReferralCard key={referral.id} referral={referral} now={now} onAction={openShare} />
            ))}
      </Stack>

      <ShareInviteDialog open={shareOpen} onClose={closeShare} />
    </>
  );
});
