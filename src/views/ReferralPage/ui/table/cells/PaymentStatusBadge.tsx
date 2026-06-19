'use client';

import { useTranslations } from 'next-intl';
import { tokens } from '@/shared/config/tokens';
import { Badge } from '@/shared/ui/Badge';
import { PaymentStatus } from '@/entities/Referral';

const LABEL_KEY = {
  [PaymentStatus.Paid]: 'payment.paid',
  [PaymentStatus.NoAction]: 'payment.no_action',
  [PaymentStatus.Churned]: 'payment.churned',
} as const satisfies Record<PaymentStatus, string>;

// Все статусы — одна серая пилюля; отличается только цвет текста: Paid — зелёный,
// остальное — вторичный. Геометрия пилюли берётся из дефолтов общего Badge.
const TONE = {
  [PaymentStatus.Paid]: { color: tokens.green.paidText, bgcolor: tokens.grey.primary },
  [PaymentStatus.NoAction]: { color: tokens.black.secondary, bgcolor: tokens.grey.primary },
  [PaymentStatus.Churned]: { color: tokens.black.secondary, bgcolor: tokens.grey.primary },
} as const satisfies Record<PaymentStatus, { color: string; bgcolor: string }>;

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const t = useTranslations('Referrals');
  return <Badge {...TONE[status]}>{t(LABEL_KEY[status])}</Badge>;
}
