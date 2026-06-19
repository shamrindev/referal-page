'use client';

import { useReferralsStore } from '@/entities/Referral';
import { tokens } from '@/shared/config/tokens';
import { SearchIcon } from '@/shared/ui/icons';
import { SoftTextField } from '@/shared/ui/SoftTextField';
import { InputAdornment } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { useTranslations } from 'next-intl';

export const SearchField = observer(function SearchField() {
  const store = useReferralsStore();
  const t = useTranslations('Referrals');

  return (
    <SoftTextField
      fullWidth
      type="search"
      placeholder={t('searchPlaceholder')}
      value={store.searchQuery}
      onChange={(event) => store.setSearchQuery(event.target.value)}
      slotProps={{
        htmlInput: { 'aria-label': t('searchAria') },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon style={{ color: tokens.grey.icon }} width={18} height={18} />
            </InputAdornment>
          ),
        },
      }}
    />
  );
});
