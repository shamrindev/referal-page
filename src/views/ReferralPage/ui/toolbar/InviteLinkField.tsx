'use client';

import { SaxCopyLinear } from '@meysam213/iconsax-react';
import { tokens } from '@/shared/config/tokens';
import { IconButton, InputAdornment } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useReferralStats } from '@/entities/ReferralStats';
import { useCopyToClipboard } from '@/shared/lib/useCopyToClipboard';
import { CopyFeedbackSnackbar } from '@/shared/ui/CopyFeedbackSnackbar';
import { SaxIcon } from '@/shared/ui/SaxIcon';
import { SoftTextField } from '@/shared/ui/SoftTextField';

export function InviteLinkField() {
  const t = useTranslations('Referrals');
  const { copied, copy } = useCopyToClipboard();
  const { data: stats } = useReferralStats();
  const link = stats?.inviteLink ?? '';

  return (
    <>
      <SoftTextField
        value={link}
        slotProps={{
          input: {
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={t('copyLinkAria')}
                  onClick={() => copy(link)}
                  disabled={!link}
                  edge="end"
                  disableRipple
                  sx={{
                    p: 0.5,
                    color: tokens.black.secondary,
                    '&:hover': { bgcolor: 'transparent', color: tokens.black.primary },
                    '&:active': { color: tokens.green.primary },
                  }}
                >
                  {/* Рамка 24×24 (Figma) с глифом 16px внутри. */}
                  <SaxIcon size={16} sx={{ width: 24, height: 24 }}>
                    <SaxCopyLinear />
                  </SaxIcon>
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{
          width: 294,
          maxWidth: '100%',
          '& .MuiOutlinedInput-root': { color: tokens.black.secondary },
        }}
      />
      <CopyFeedbackSnackbar open={copied} message={t('linkCopied')} />
    </>
  );
}
