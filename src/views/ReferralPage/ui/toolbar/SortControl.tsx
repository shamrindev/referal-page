'use client';

import { SaxArrangeSquare2Linear } from '@meysam213/iconsax-react';
import { observer } from 'mobx-react-lite';
import { useTranslations } from 'next-intl';
import { useReferralsStore, type SortOrder } from '@/entities/Referral';
import { PopoverSelect, type PopoverOption } from '@/shared/ui/PopoverSelect';

export const SortControl = observer(function SortControl() {
  const t = useTranslations('Referrals');
  const store = useReferralsStore();

  const options: PopoverOption<SortOrder>[] = [
    { value: 'default', label: t('sort.default') },
    { value: 'newest', label: t('sort.newest') },
    { value: 'oldest', label: t('sort.oldest') },
    { value: 'most_profitable', label: t('sort.most_profitable') },
    { value: 'line_1_first', label: t('sort.line_1_first') },
    { value: 'line_2_first', label: t('sort.line_2_first') },
  ];
  const current = options.find((option) => option.value === store.sortOrder);

  return (
    <PopoverSelect
      icon={<SaxArrangeSquare2Linear />}
      label={current ? current.label : t('sort.default')}
      ariaLabel={t('sortTitle')}
      value={store.sortOrder}
      options={options}
      onChange={store.setSortOrder}
      active={store.sortOrder !== 'default'}
    />
  );
});
