import type { SxProps, Theme } from '@mui/material';

/**
 * Разворачивает массивную форму `sx` из MUI, чтобы проброшенный `sx`-проп не
 * затирал базовые стили компонента. Поздние аргументы побеждают, falsy отбрасываются.
 *
 * @example sx={combineSx(baseSx, props.sx)}
 */
export function combineSx(...parts: Array<SxProps<Theme> | false | undefined>): SxProps<Theme> {
  return parts.flatMap((part) =>
    part ? (Array.isArray(part) ? part : [part]) : [],
  ) as SxProps<Theme>;
}
