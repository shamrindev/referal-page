'use client';

import { SaxProfile2UserLinear } from '@meysam213/iconsax-react';
import { observer } from 'mobx-react-lite';
import { useTranslations } from 'next-intl';
import {
  ActionStatus,
  useReferralsStore,
  type ActionStatusFilter as ActionStatusFilterValue,
} from '@/entities/Referral';
import { PopoverSelect, type PopoverOption } from '@/shared/ui/PopoverSelect';

export const ActionStatusFilter = observer(function ActionStatusFilter() {
  const t = useTranslations('Referrals');
  const store = useReferralsStore();

  // Формулировки в меню следуют дизайну фильтра и отличаются от текста в ячейке
  // таблицы (состояние «просмотрено»).
  const options: PopoverOption<ActionStatusFilterValue>[] = [
    { value: 'all', label: t('filterAll') },
    { value: ActionStatus.Active, label: t('action.active') },
    { value: ActionStatus.ViewedInvite, label: t('filterViewedInvite') },
    { value: ActionStatus.Inactive, label: t('action.inactive') },
    { value: ActionStatus.CreatedAccount, label: t('action.created_account') },
  ];

  return (
    <PopoverSelect
      icon={<SaxProfile2UserLinear />}
      label={t('filterActionTitle')}
      value={store.actionStatusFilter}
      options={options}
      onChange={store.setActionStatusFilter}
      active={store.actionStatusFilter !== 'all'}
    />
  );
});
