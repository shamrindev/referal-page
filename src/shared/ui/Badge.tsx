import type { ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';
import { combineSx } from '@/shared/lib/sx';

export interface BadgeProps {
  children: ReactNode;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  color?: string;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  bgcolor?: string;
  minWidth?: number;
  weight?: number;
  paddingX?: number;
  paddingY?: number;
  radius?: number | string;
  fontSize?: number;
  sx?: SxProps<Theme>;
}

// Дефолты — каноничная геометрия пилюли из Figma, общая для всех чипов таблицы.
// Переопределять стоит только тон (и minWidth для счётчиков), но не размеры — иначе пилюли разъедутся.
export function Badge({
  children,
  color,
  bgcolor,
  minWidth,
  weight = 500,
  paddingX = 1.25,
  paddingY = 0.5,
  radius = '8px',
  fontSize = 14,
  sx,
}: BadgeProps) {
  return (
    <Box
      component="span"
      sx={combineSx(
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          whiteSpace: 'nowrap',
          lineHeight: 1.4,
          px: paddingX,
          py: paddingY,
          borderRadius: radius,
          fontSize,
          fontWeight: weight,
          minWidth,
          color,
          bgcolor,
        },
        sx,
      )}
    >
      {children}
    </Box>
  );
}
