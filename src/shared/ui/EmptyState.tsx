import type { ReactNode } from 'react';
import { tokens } from '@/shared/config/tokens';
import { Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { combineSx } from '@/shared/lib/sx';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  sx?: SxProps<Theme>;
}

// Весь текст приходит от вызывающей стороны — у примитива нет собственных строк (i18n снаружи).
// role/aria-live: смену результата (например, фильтр свёл список к нулю) озвучивает скринридер.
export function EmptyState({ icon, title, description, action, sx }: EmptyStateProps) {
  return (
    <Stack
      role="status"
      aria-live="polite"
      spacing={1.5}
      sx={combineSx({ alignItems: 'center', textAlign: 'center', py: { xs: 6, md: 9 }, px: 2 }, sx)}
    >
      {icon}
      <Typography sx={{ fontSize: 18, fontWeight: 600, color: tokens.black.primary }}>{title}</Typography>
      {description ? <Typography sx={{ color: tokens.black.secondary }}>{description}</Typography> : null}
      {action}
    </Stack>
  );
}
