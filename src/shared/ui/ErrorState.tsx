import type { ReactNode } from 'react';
import { tokens } from '@/shared/config/tokens';
import { Button, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { combineSx } from '@/shared/lib/sx';

export interface ErrorStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  onRetry?: () => void;
  retryLabel?: ReactNode;
  compact?: boolean;
  sx?: SxProps<Theme>;
}

// Весь текст приходит от вызывающей стороны — у примитива нет собственных строк (i18n снаружи).
export function ErrorState({
  icon,
  title,
  description,
  onRetry,
  retryLabel,
  compact = false,
  sx,
}: ErrorStateProps) {
  return (
    <Stack
      role="alert"
      spacing={1.5}
      sx={combineSx(
        {
          alignItems: 'center',
          textAlign: 'center',
          px: 2,
          py: compact ? { xs: 3, md: 4 } : { xs: 6, md: 9 },
        },
        sx,
      )}
    >
      {icon}
      <Typography sx={{ fontSize: compact ? 16 : 18, fontWeight: 600, color: tokens.black.primary }}>
        {title}
      </Typography>
      {description ? <Typography sx={{ color: tokens.black.secondary }}>{description}</Typography> : null}
      {onRetry ? (
        <Button
          onClick={onRetry}
          variant="outlined"
          sx={{ color: tokens.green.primary, fontWeight: 600, borderColor: 'divider' }}
        >
          {retryLabel}
        </Button>
      ) : null}
    </Stack>
  );
}
