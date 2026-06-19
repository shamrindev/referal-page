'use client';

import { AccountBalanceWalletRounded, ChevronRightRounded } from '@mui/icons-material';
import { tokens } from '@/shared/config/tokens';
import { Box, ButtonBase, Skeleton, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useReferralStats } from '@/entities/ReferralStats';
import { formatMoney } from '@/shared/lib/format';
import { LocaleSwitcher } from './LocaleSwitcher';

function WalletPill() {
  const t = useTranslations('Header');
  const { data: stats, isError } = useReferralStats();
  return (
    <ButtonBase
      aria-label={t('walletAria', { balance: stats ? formatMoney(stats.walletBalance) : '—' })}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        bgcolor: tokens.green.primary,
        color: tokens.white,
        borderRadius: 999,
        pl: 1.75,
        pr: 1,
        py: 0.75,
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: tokens.white,
          outlineOffset: 2,
        },
      }}
    >
      <AccountBalanceWalletRounded sx={{ fontSize: 20 }} />
      {stats ? (
        <Typography component="span" sx={{ fontWeight: 700, fontSize: 15 }}>
          {formatMoney(stats.walletBalance)}
        </Typography>
      ) : isError ? (
        <Typography component="span" sx={{ fontWeight: 700, fontSize: 15 }}>
          —
        </Typography>
      ) : (
        <Skeleton variant="text" width={56} sx={{ bgcolor: 'rgba(255,255,255,0.35)' }} />
      )}
      <ChevronRightRounded sx={{ fontSize: 20 }} />
    </ButtonBase>
  );
}

export function AppHeader() {
  const t = useTranslations('Header');

  return (
    <Box
      component="header"
      sx={{
        height: 64,
        px: 3,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: tokens.white,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography component="h1" variant="h4" sx={{ color: tokens.black.primary }}>
        {t('title')}
      </Typography>

      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <LocaleSwitcher />
        <WalletPill />
      </Stack>
    </Box>
  );
}
