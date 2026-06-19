'use client';

import { type ReactNode, useMemo } from 'react';
import { tokens } from '@/shared/config/tokens';
import { Box, Stack, Typography } from '@mui/material';
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useTranslations } from 'next-intl';
import { referralAccent, type Referral } from '@/entities/Referral';
import { ActionStatusText } from './cells/ActionStatusText';
import { CreditDateCell } from './cells/CreditDateCell';
import { MonthsBadge } from './cells/MonthsBadge';
import { MyCreditsCell } from './cells/MyCreditsCell';
import { PaymentStatusBadge } from './cells/PaymentStatusBadge';
import { ReferralActionCell } from './cells/ReferralActionCell';
import { ReferralAvatar } from './cells/ReferralAvatar';
import { ReferralDate } from './cells/ReferralDate';

type Cell = GridRenderCellParams<Referral>;

// `flex` распределяет избыток ширины пропорционально весу, а одноимённый
// `minWidth` (то же число в px) задаёт пол колонки — на их сумме грид начинает
// скроллиться по горизонтали, а не сжимать ячейки. Калибровано по самому
// широкому контенту, чтобы ничего не обрезалось многоточием.
const WIDTH = {
  id: 74,
  referral: 136,
  level: 72,
  registeredAt: 124,
  actionStatus: 176,
  paymentStatus: 136,
  monthsOnPro: 116,
  creditedAt: 118,
  myCredits: 146,
  action: 192,
} as const;

/**
 * Определения колонок для `DataGrid` рефералов. Склейка widget-слоя: привязывает
 * переводчик и опорную дату к доменным ячейкам сущности через `renderCell`. Первая
 * колонка держит построчную акцентную полосу (по статусу действия), остальное
 * решают сами ячейки. Сортировка/фильтрация здесь выключены — ими управляет
 * тулбар через стор, грид только рендерит.
 */
export function useReferralColumns(now: Date, onAction: () => void): GridColDef<Referral>[] {
  const t = useTranslations('Referrals');

  return useMemo<GridColDef<Referral>[]>(() => {
    const col = (
      field: keyof typeof WIDTH,
      renderCell: (params: Cell) => ReactNode,
    ): GridColDef<Referral> => ({
      field,
      headerName: t(`column.${field}`),
      flex: WIDTH[field],
      minWidth: WIDTH[field],
      sortable: false,
      renderCell,
    });

    return [
      col('id', ({ row }) => {
        const accent = referralAccent(row.actionStatus);
        return (
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', height: '100%' }}>
            <Box
              sx={{
                width: 3,
                height: 28,
                borderRadius: 2,
                bgcolor: `${accent}.main`,
                flexShrink: 0,
              }}
            />
            <Typography sx={{ fontSize: 14, color: tokens.black.primary }}>{row.id}</Typography>
          </Stack>
        );
      }),
      col('referral', ({ row }) => (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', height: '100%' }}>
          <ReferralAvatar name={row.name} src={row.avatarUrl} />
          <Typography sx={{ fontSize: 14, fontWeight: 500, color: tokens.black.primary }} noWrap>
            {row.name}
          </Typography>
        </Stack>
      )),
      col('level', ({ row }) => (
        <Typography sx={{ fontSize: 14, color: tokens.black.secondary }}>
          {t('line', { n: row.line })}
        </Typography>
      )),
      col('registeredAt', ({ row }) => <ReferralDate iso={row.registeredAt} now={now} />),
      col('actionStatus', ({ row }) => <ActionStatusText status={row.actionStatus} />),
      col('paymentStatus', ({ row }) => <PaymentStatusBadge status={row.paymentStatus} />),
      col('monthsOnPro', ({ row }) => <MonthsBadge count={row.monthsOnPro} />),
      col('creditedAt', ({ row }) => <CreditDateCell iso={row.creditedAt} />),
      col('myCredits', ({ row }) => (
        <MyCreditsCell percent={row.commissionPercent} amount={row.monthlyAmount} />
      )),
      col('action', ({ row }) => (
        <ReferralActionCell status={row.actionStatus} onAction={onAction} />
      )),
    ];
  }, [t, now, onAction]);
}
