import { LinearProgress, type SxProps, type Theme } from '@mui/material';
import { combineSx } from '@/shared/lib/sx';

export interface ProgressBarProps {
  value: number;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  trackColor: string;
  /** Готовое CSS-значение цвета (например, токен), не путь в палитре темы. */
  barColor: string;
  height?: number;
  sx?: SxProps<Theme>;
}

// Цвета — обязательные пропсы без дефолтов, чтобы примитив не знал о палитре продукта.
// Передаём конкретные значения (tokens.*), а не путь в палитру темы: путь-строка
// не резолвится во вложенном sx-селекторе бара и молча даёт серый.
export function ProgressBar({ value, trackColor, barColor, height = 7, sx }: ProgressBarProps) {
  return (
    <LinearProgress
      variant="determinate"
      value={value}
      sx={combineSx(
        {
          height,
          borderRadius: 999,
          bgcolor: trackColor,
          '& .MuiLinearProgress-bar': { borderRadius: 999, bgcolor: barColor },
        },
        sx,
      )}
    />
  );
}
