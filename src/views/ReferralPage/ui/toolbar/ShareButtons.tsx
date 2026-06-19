'use client';

import { useReferralStats } from '@/entities/ReferralStats';
import { telegramShareUrl, whatsappShareUrl } from '@/shared/lib/shareLinks';
import { TelegramIcon } from '@/shared/ui/icons';
import { SaxIcon } from '@/shared/ui/SaxIcon';
import { SaxCryptoWhatsappLinear } from '@meysam213/iconsax-react';
import { Button, Stack } from '@mui/material';
import { useTranslations } from 'next-intl';

export function ShareButtons() {
  const t = useTranslations('Referrals');
  const { data: stats } = useReferralStats();
  const link = stats?.inviteLink ?? '';
  const text = t('shareText');

  return (
    <Stack direction="row" spacing={1.5}>
      <Button
        component="a"
        href={telegramShareUrl(link, text)}
        target="_blank"
        rel="noopener noreferrer"
        variant="pill"
        disabled={!link}
        startIcon={<TelegramIcon width={19} height={19} />}
      >
        {t('telegram')}
      </Button>
      <Button
        component="a"
        href={whatsappShareUrl(link, text)}
        target="_blank"
        rel="noopener noreferrer"
        variant="pill"
        disabled={!link}
        // 19px — под стать соседнему TelegramIcon (19px).
        startIcon={
          <SaxIcon size={19}>
            <SaxCryptoWhatsappLinear />
          </SaxIcon>
        }
      >
        {t('whatsapp')}
      </Button>
    </Stack>
  );
}
