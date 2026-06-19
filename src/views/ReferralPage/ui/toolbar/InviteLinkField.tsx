'use client';

import { SaxCopyLinear } from '@meysam213/iconsax-react';
import { tokens } from '@/shared/config/tokens';
import { Box, IconButton, InputAdornment, Snackbar } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useReferralStats } from '@/entities/ReferralStats';
import { useCopyToClipboard } from '@/shared/lib/useCopyToClipboard';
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
                  {/* Рамка 24×24 (Figma) с глифом 16px внутри. Иконки iconsax
                      рендерятся в `1em` (props width/height игнорируются), поэтому
                      размер глифа задаётся через fontSize. */}
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 16,
                    }}
                  >
                    <SaxCopyLinear />
                  </Box>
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
      <Snackbar
        open={copied}
        message={t('linkCopied')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </>
  );
}
