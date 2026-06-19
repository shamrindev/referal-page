import type { ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';
import { combineSx } from '@/shared/lib/sx';

interface SaxIconProps {
  children: ReactNode;
  /** Размер глифа в px (по умолчанию 24). */
  size?: number;
  sx?: SxProps<Theme>;
}

// Иконки iconsax рендерятся в `1em` (пропсы width/height игнорируются), поэтому
// размер задаётся через fontSize. Обёртка держит этот воркэраунд в одном месте.
export function SaxIcon({ children, size = 24, sx }: SaxIconProps) {
  return (
    <Box
      component="span"
      sx={combineSx(
        { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: size },
        sx,
      )}
    >
      {children}
    </Box>
  );
}
