'use client';

import type { ComponentType, SVGProps } from 'react';
import { CloseRounded } from '@mui/icons-material';
import { Box, Button, Dialog, IconButton, Snackbar, Stack, Typography } from '@mui/material';
import {
  SaxCryptoFacebookLinear,
  SaxCryptoGoogle1Linear,
  SaxCryptoWhatsappLinear,
} from '@meysam213/iconsax-react';
import { useTranslations } from 'next-intl';
import { useReferralStats } from '@/entities/ReferralStats';
import { tokens } from '@/shared/config/tokens';
import {
  facebookShareUrl,
  googleShareUrl,
  telegramShareUrl,
  whatsappShareUrl,
} from '@/shared/lib/shareLinks';
import { useCopyToClipboard } from '@/shared/lib/useCopyToClipboard';
import { GiftIcon, TelegramIcon } from '@/shared/ui/icons';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface Network {
  labelKey: 'whatsapp' | 'telegram' | 'google' | 'facebook';
  Icon: IconComponent;
  build: (link: string, text: string) => string;
}

// Популярные сети в порядке макета. Иконка — прямая кнопка шэра: клик открывает
// предзаполненную ссылку этой сети в новой вкладке (без бэкенда).
const NETWORKS: Network[] = [
  { labelKey: 'whatsapp', Icon: SaxCryptoWhatsappLinear, build: whatsappShareUrl },
  { labelKey: 'telegram', Icon: TelegramIcon, build: telegramShareUrl },
  { labelKey: 'google', Icon: SaxCryptoGoogle1Linear, build: googleShareUrl },
  { labelKey: 'facebook', Icon: SaxCryptoFacebookLinear, build: (link) => facebookShareUrl(link) },
];

const openExternal = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

/**
 * «Поделиться» — диалог из CTA строки: ссылку на страницу приглашения можно
 * отправить в конкретную сеть (иконки) или в системный share-лист («Отправить»,
 * с фолбэком на копирование ссылки). Ссылку берём из сводки ReferralStats.
 */
export function ShareInviteDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations('Referrals');
  const { data: stats } = useReferralStats();
  const { copied, copy } = useCopyToClipboard();

  const link = stats?.inviteLink ?? '';

  // Основное действие: системный share-лист, где он есть; иначе — копируем ссылку.
  const send = async () => {
    if (!link) return;
    const text = t('shareText');
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ text, url: link });
        onClose();
        return;
      } catch {
        /* пользователь отменил или API недоступен — копируем как фолбэк */
      }
    }
    copy(link);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        aria-labelledby="share-dialog-title"
        slotProps={{
          paper: {
            sx: {
              position: 'relative',
              width: '100%',
              maxWidth: 420,
              m: 2,
              p: { xs: 3, sm: 4 },
              borderRadius: '20px',
              textAlign: 'center',
            },
          },
        }}
      >
        <IconButton
          aria-label={t('share.close')}
          onClick={onClose}
          sx={{ position: 'absolute', top: 12, right: 12, color: tokens.grey.dark }}
        >
          <CloseRounded />
        </IconButton>

        <Stack spacing={2.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: tokens.green.paidText,
            }}
          >
            <GiftIcon width={30} height={30} />
          </Box>

          {/* Сети — прямые кнопки шэра, без выбранного состояния (как в макете). */}
          <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
            {NETWORKS.map(({ labelKey, Icon, build }) => (
              <IconButton
                key={labelKey}
                aria-label={t(labelKey)}
                onClick={() => link && openExternal(build(link, t('shareText')))}
                disabled={!link}
                disableRipple
                sx={{
                  p: 1,
                  color: tokens.grey.icon,
                  transition: 'color 0.15s',
                  '&:hover': { backgroundColor: 'transparent', color: tokens.black.primary },
                }}
              >
                <Icon width={24} height={24} />
              </IconButton>
            ))}
          </Stack>

          <Stack spacing={1} sx={{ alignItems: 'center' }}>
            <Typography id="share-dialog-title" variant="h5" sx={{ fontWeight: 700 }}>
              {t('share.title')}
            </Typography>
            <Typography sx={{ color: tokens.black.secondary, fontSize: 15 }}>
              {t('share.subtitle')}
            </Typography>
          </Stack>

          <Stack spacing={1.5} sx={{ width: '100%', pt: 1 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={send}
              disabled={!link}
              sx={{ height: 48, borderRadius: '12px', fontSize: 15, fontWeight: 600 }}
            >
              {t('share.send')}
            </Button>
            <Button
              onClick={onClose}
              sx={{
                height: 48,
                borderRadius: '12px',
                fontSize: 15,
                fontWeight: 600,
                color: tokens.black.primary,
                bgcolor: 'action.hover',
                '&:hover': { bgcolor: 'action.selected' },
              }}
            >
              {t('share.back')}
            </Button>
          </Stack>
        </Stack>
      </Dialog>

      <Snackbar
        open={copied}
        message={t('linkCopied')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </>
  );
}
