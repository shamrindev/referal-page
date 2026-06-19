'use client';

import { useReferralStats } from '@/entities/ReferralStats';
import { telegramShareUrl, whatsappShareUrl } from '@/shared/lib/shareLinks';
import { TelegramIcon } from '@/shared/ui/icons';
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
        // iconsax рендерится в 1em (width/height игнорируются), поэтому размер
        // задаём через fontSize — заодно совпадает с TelegramIcon (19px) рядом.
        startIcon={<SaxCryptoWhatsappLinear style={{ fontSize: 19 }} />}
      >
        {t('whatsapp')}
      </Button>
    </Stack>
  );
}
