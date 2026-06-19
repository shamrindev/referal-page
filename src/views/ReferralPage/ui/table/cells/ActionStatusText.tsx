'use client';

import { Typography } from '@mui/material';
import { tokens } from '@/shared/config/tokens';
import { useTranslations } from 'next-intl';
import { ActionStatus } from '@/entities/Referral';

const LABEL_KEY = {
  [ActionStatus.Active]: 'action.active',
  [ActionStatus.ViewedInvite]: 'action.viewed_invite',
  [ActionStatus.CreatedAccount]: 'action.created_account',
  [ActionStatus.Inactive]: 'action.inactive',
} as const satisfies Record<ActionStatus, string>;

export function ActionStatusText({ status }: { status: ActionStatus }) {
  const t = useTranslations('Referrals');
  return (
    <Typography sx={{ fontSize: 14, color: tokens.black.primary }}>
      {t(LABEL_KEY[status])}
    </Typography>
  );
}
