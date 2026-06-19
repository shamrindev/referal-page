'use client';

import { SaxDollarCircleLinear } from '@meysam213/iconsax-react';
import { observer } from 'mobx-react-lite';
import { useTranslations } from 'next-intl';
import {
  PaymentStatus,
  useReferralsStore,
  type PaymentStatusFilter as PaymentStatusFilterValue,
} from '@/entities/Referral';
import { PopoverSelect, type PopoverOption } from '@/shared/ui/PopoverSelect';

export const PaymentStatusFilter = observer(function PaymentStatusFilter() {
  const t = useTranslations('Referrals');
  const store = useReferralsStore();

  const options: PopoverOption<PaymentStatusFilterValue>[] = [
    { value: 'all', label: t('filterAll') },
    { value: PaymentStatus.Paid, label: t('filterPaid') },
    { value: 'unpaid', label: t('filterUnpaid') },
  ];

  return (
    <PopoverSelect
      icon={<SaxDollarCircleLinear />}
      label={t('filterPaymentTitle')}
      value={store.paymentStatusFilter}
      options={options}
      onChange={store.setPaymentStatusFilter}
      active={store.paymentStatusFilter !== 'all'}
    />
  );
});
