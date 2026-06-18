'use client';

import { type ReactNode, useId, useState } from 'react';
import { KeyboardArrowDownRounded } from '@mui/icons-material';
import {
  Box,
  ButtonBase,
  Collapse,
  Fade,
  FormControlLabel,
  Popover,
  Radio,
  RadioGroup,
} from '@mui/material';
import { tokens } from '@/shared/config/tokens';

export interface PopoverOption<T extends string> {
  value: T;
  label: string;
}

interface PopoverSelectProps<T extends string> {
  label: string;
  value: T;
  options: PopoverOption<T>[];
  onChange: (value: T) => void;
  icon?: ReactNode;
  active?: boolean;
  ariaLabel?: string;
}

const RADIUS = '16px';

// Открытая карточка повторяет триггер и встаёт ровно поверх него, а опции
// разворачиваются ниже — так триггер и меню читаются как один элемент без шва,
// и выбор закрывает их без скачка стилей.
export function PopoverSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  icon,
  active = false,
  ariaLabel,
}: PopoverSelectProps<T>) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const listboxId = useId();
  const close = () => setAnchorEl(null);

  // Одна «лицевая» вёрстка используется и для кнопки на странице, и для шапки карточки —
  // чтобы открытие выглядело как разворачивание кнопки в карточку, а не подмена.
  const face = (
    <>
      {icon ? (
        <Box
          sx={{
            display: 'inline-flex',
            // Иконки iconsax рендерятся в 1em (пропсы width/height игнорируются),
            // поэтому размер задаём здесь через fontSize.
            fontSize: 20,
            color: active ? tokens.green.primary : tokens.black.secondary,
          }}
        >
          {icon}
        </Box>
      ) : null}
      <Box
        component="span"
        sx={{
          flex: 1,
          textAlign: 'left',
          whiteSpace: 'nowrap',
          fontSize: 14,
          fontWeight: 500,
          color: tokens.black.primary,
        }}
      >
        {label}
      </Box>
      <KeyboardArrowDownRounded
        sx={{
          fontSize: 20,
          color: tokens.black.secondary,
          transition: 'transform 0.2s',
          transform: open ? 'rotate(180deg)' : 'none',
        }}
      />
    </>
  );

  const faceSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    width: '100%',
    px: 2,
    py: 1.25,
  } as const;

  return (
    <>
      <ButtonBase
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel ?? label}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{
          ...faceSx,
          // Сжимаемся по контенту, чтобы пилюля на странице была компактной (flex: 1 у
          // лейбла здесь не работает, пока строка ужимается). Открытая карточка шире.
          display: 'inline-flex',
          width: 'auto',
          bgcolor: tokens.white,
          border: '1px solid',
          borderColor: active ? tokens.green.primary : 'divider',
          borderRadius: RADIUS,
          '&:hover': { borderColor: active ? tokens.green.primary : tokens.grey.dark },
          '&:focus-visible': { borderColor: tokens.green.primary },
        }}
      >
        {face}
      </ButtonBase>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={close}
        // Накладываем карточку точно поверх триггера (тот же верхний левый угол и ширина).
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        // Только fade без масштабирования, чтобы карточка не выглядела перекошенной;
        // разворот делает Collapse ниже. При закрытии снизу проступает тот же триггер.
        slots={{ transition: Fade }}
        slotProps={{
          transition: { timeout: 140 },
          paper: {
            sx: {
              // Не уже триггера; расширяется под самую длинную опцию.
              minWidth: anchorEl?.offsetWidth,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: RADIUS,
              boxShadow: '0 12px 24px -8px rgba(16, 24, 40, 0.12)',
              overflow: 'hidden',
            },
          },
        }}
      >
        {/* Шапка повторяет триггер и закрывает по клику. aria-hidden: она дублирует
            лейбл триггера, который и так именует контрол. */}
        <ButtonBase aria-hidden tabIndex={-1} onClick={close} sx={faceSx}>
          {face}
        </ButtonBase>

        <Collapse in appear timeout={200}>
          <RadioGroup
            id={listboxId}
            aria-label={ariaLabel ?? label}
            value={value}
            onChange={(_, next) => {
              // RadioGroup отдаёт значение как string; сужаем обратно до реальной опции
              // вместо приведения типа, чтобы наружу проходили только известные значения.
              const match = options.find((option) => option.value === next);
              if (!match) return;
              onChange(match.value);
              close();
            }}
          >
            {options.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                label={option.label}
                labelPlacement="start"
                control={
                  <Radio
                    size="small"
                    sx={{
                      p: 0,
                      color: tokens.grey.line,
                      '&.Mui-checked': { color: tokens.black.primary },
                    }}
                  />
                }
                sx={{
                  m: 0,
                  width: '100%',
                  justifyContent: 'space-between',
                  gap: 2,
                  px: 2,
                  py: 1.5,
                  borderTop: '1px solid',
                  borderColor: 'divider',
                  '& .MuiFormControlLabel-label': {
                    fontSize: 14,
                    color: tokens.black.primary,
                    whiteSpace: 'nowrap',
                  },
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              />
            ))}
          </RadioGroup>
        </Collapse>
      </Popover>
    </>
  );
}
