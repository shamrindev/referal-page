import type { ReactNode } from 'react';
import { Box } from '@mui/material';

export interface BadgeProps {
  children: ReactNode;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  color?: string;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  bgcolor?: string;
  /** Минимальная ширина для счётчиков, чтобы однозначные числа не схлопывались. */
  minWidth?: number;
}

// Каноничная геометрия пилюли из Figma — общий источник для статичного Badge и его
// интерактивных двойников (кнопка-действие), чтобы чипы таблицы не разъезжались.
export const badgePillSx = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  lineHeight: 1.4,
  px: 1.25,
  py: 0.5,
  borderRadius: '8px',
  fontSize: 14,
  fontWeight: 500,
} as const;

// Чип таблицы: геометрия фиксирована, варьируется только тон (и minWidth для счётчиков).
export function Badge({ children, color, bgcolor, minWidth }: BadgeProps) {
  return (
    <Box component="span" sx={{ ...badgePillSx, minWidth, color, bgcolor }}>
      {children}
    </Box>
  );
}
