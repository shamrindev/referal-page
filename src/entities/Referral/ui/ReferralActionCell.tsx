'use client';

import { ButtonBase } from '@mui/material';
import { useTranslations } from 'next-intl';
import { tokens } from '@/shared/config/tokens';
import { Badge } from '@/shared/ui/Badge';
import { referralAction } from '../lib/derive';
import { ActionStatus, ReferralAction } from '../model/types';

const LABEL_KEY = {
  [ReferralAction.None]: 'actionButton.none',
  [ReferralAction.SendReminder]: 'actionButton.send_reminder',
  [ReferralAction.SendDiscount]: 'actionButton.send_discount',
} as const satisfies Record<ReferralAction, string>;

// Ячейка domain-pure: поднимает `onAction`, а решение принимает вид. Без обработчика
// откатывается к неинтерактивной метке.
export function ReferralActionCell({
  status,
  onAction,
}: {
  status: ActionStatus;
  onAction?: () => void;
}) {
  const t = useTranslations('Referrals');
  const action = referralAction(status);

  if (action === ReferralAction.None) {
    // «Нет» — пассивное состояние: без пилюли, простой текст в той же геометрии,
    // чтобы выравниваться по лейблам кнопок-действий выше/ниже.
    return <Badge color={tokens.black.secondary}>{t(LABEL_KEY[ReferralAction.None])}</Badge>;
  }

  const label = t(LABEL_KEY[action]);

  if (!onAction) {
    // Без обработчика — зелёный лейбл на той же серой пилюле.
    return (
      <Badge color={tokens.green.primary} bgcolor={tokens.grey.primary}>
        {label}
      </Badge>
    );
  }

  return (
    <ButtonBase
      onClick={onAction}
      aria-label={label}
      sx={{
        // Интерактивный двойник серой пилюли Badge: та же геометрия, зелёный лейбл.
        fontSize: 14,
        fontWeight: 500,
        lineHeight: 1.4,
        color: tokens.green.primary,
        bgcolor: tokens.grey.primary,
        borderRadius: '8px',
        px: 1.25,
        py: 0.5,
        whiteSpace: 'nowrap',
        transition: 'background-color 0.15s',
        '&:hover': { bgcolor: tokens.border },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: tokens.green.primary,
          outlineOffset: 1,
        },
      }}
    >
      {label}
    </ButtonBase>
  );
}
