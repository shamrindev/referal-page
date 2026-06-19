'use client';

import type { ReactNode } from 'react';
import { tokens } from '@/shared/config/tokens';
import { Box, Divider, Skeleton, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { referralAccent, type Referral } from '@/entities/Referral';
import { ActionStatusText } from './cells/ActionStatusText';
import { CreditDateCell } from './cells/CreditDateCell';
import { MonthsBadge } from './cells/MonthsBadge';
import { MyCreditsCell } from './cells/MyCreditsCell';
import { PaymentStatusBadge } from './cells/PaymentStatusBadge';
import { ReferralActionCell } from './cells/ReferralActionCell';
import { ReferralAvatar } from './cells/ReferralAvatar';
import { ReferralDate } from './cells/ReferralDate';

// Пара <dt>/<dd> в обёртке-div (валидно внутри <dl>), чтобы скринридеры
// озвучивали их связь.
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ justifyContent: 'space-between', alignItems: 'center' }}
    >
      <Typography
        component="dt"
        sx={{ fontSize: 13, color: tokens.black.secondary, flexShrink: 0 }}
      >
        {label}
      </Typography>
      <Box component="dd" sx={{ m: 0, textAlign: 'right', minWidth: 0 }}>
        {children}
      </Box>
    </Stack>
  );
}

// Оболочка карточки — общая для реальной карточки и скелетона, чтобы их размеры
// (а значит и высота при загрузке) не расходились.
const cardShellSx = {
  position: 'relative',
  p: 2,
  pl: 2.25,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  bgcolor: tokens.white,
  overflow: 'hidden',
} as const;

const accentBarSx = {
  position: 'absolute',
  left: 0,
  top: 14,
  bottom: 14,
  width: 3,
  borderRadius: 2,
} as const;

// Ниже md таблица схлопывается в такие карточки.
export function ReferralCard({
  referral,
  now,
  onAction,
}: {
  referral: Referral;
  now: Date;
  onAction?: () => void;
}) {
  const t = useTranslations('Referrals');
  const accent = referralAccent(referral.actionStatus);

  return (
    <Box sx={cardShellSx}>
      <Box sx={{ ...accentBarSx, bgcolor: `${accent}.main` }} />

      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <ReferralAvatar name={referral.name} src={referral.avatarUrl} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: 15, fontWeight: 600, color: tokens.black.primary }}>
              {referral.name}
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: tokens.black.secondary,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {referral.id} · {t('line', { n: referral.line })}
            </Typography>
          </Box>
          <PaymentStatusBadge status={referral.paymentStatus} />
        </Stack>

        <Divider />

        <Stack component="dl" spacing={1.25} sx={{ m: 0 }}>
          <Field label={t('column.registeredAt')}>
            <ReferralDate iso={referral.registeredAt} now={now} align="right" />
          </Field>
          <Field label={t('column.actionStatus')}>
            <ActionStatusText status={referral.actionStatus} />
          </Field>
          <Field label={t('column.monthsOnPro')}>
            <MonthsBadge count={referral.monthsOnPro} />
          </Field>
          <Field label={t('column.creditedAt')}>
            <CreditDateCell iso={referral.creditedAt} />
          </Field>
          <Field label={t('column.myCredits')}>
            <MyCreditsCell percent={referral.commissionPercent} amount={referral.monthlyAmount} />
          </Field>
          <Field label={t('column.action')}>
            <ReferralActionCell status={referral.actionStatus} onAction={onAction} />
          </Field>
        </Stack>
      </Stack>
    </Box>
  );
}

// Скелетон повторяет вёрстку ReferralCard (та же оболочка, шапка, разделитель и 6
// строк dl), поэтому его высота берётся из структуры, а не из «магического» числа —
// при изменении карточки скелетон подстраивается сам, без рассинхрона при загрузке.
function SkeletonField({ value }: { value: ReactNode }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ justifyContent: 'space-between', alignItems: 'center' }}
    >
      <Skeleton variant="text" width={92} sx={{ fontSize: 13 }} />
      {value}
    </Stack>
  );
}

export function ReferralCardSkeleton() {
  return (
    <Box sx={cardShellSx}>
      <Box sx={{ ...accentBarSx, bgcolor: 'divider' }} />

      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Skeleton variant="circular" width={36} height={36} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Skeleton variant="text" width="55%" sx={{ fontSize: 15 }} />
            <Skeleton variant="text" width="40%" sx={{ fontSize: 12 }} />
          </Box>
          <Skeleton variant="rounded" width={64} height={24} />
        </Stack>

        <Divider />

        <Stack spacing={1.25}>
          {/* Дата регистрации — две строки (дата + относительное время), как в ячейке. */}
          <SkeletonField
            value={
              <Box sx={{ textAlign: 'right' }}>
                <Skeleton variant="text" width={72} sx={{ fontSize: 14, ml: 'auto' }} />
                <Skeleton variant="text" width={52} sx={{ fontSize: 12, ml: 'auto' }} />
              </Box>
            }
          />
          <SkeletonField value={<Skeleton variant="text" width={64} sx={{ fontSize: 14 }} />} />
          <SkeletonField value={<Skeleton variant="rounded" width={28} height={24} />} />
          <SkeletonField value={<Skeleton variant="text" width={72} sx={{ fontSize: 14 }} />} />
          <SkeletonField value={<Skeleton variant="text" width={96} sx={{ fontSize: 14 }} />} />
          <SkeletonField value={<Skeleton variant="text" width={48} sx={{ fontSize: 14 }} />} />
        </Stack>
      </Stack>
    </Box>
  );
}
