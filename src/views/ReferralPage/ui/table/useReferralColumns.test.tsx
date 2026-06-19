import type { ReactNode } from 'react';
import { renderHook } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import messages from '../../../../../messages/ru.json';
import { useReferralColumns } from './useReferralColumns';

function wrapper({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider locale="ru" messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}

describe('useReferralColumns', () => {
  it('возвращает десять колонок реферралов по порядку со стабильными полями', () => {
    const { result } = renderHook(() => useReferralColumns(new Date('2026-06-18'), () => {}), {
      wrapper,
    });

    expect(result.current.map((column) => column.field)).toEqual([
      'id',
      'referral',
      'level',
      'registeredAt',
      'actionStatus',
      'paymentStatus',
      'monthsOnPro',
      'creditedAt',
      'myCredits',
      'action',
    ]);
  });

  it('переводит заголовок для колонки id', () => {
    const { result } = renderHook(() => useReferralColumns(new Date('2026-06-18'), () => {}), {
      wrapper,
    });
    const idColumn = result.current[0];
    expect(idColumn?.headerName).toBe('ID');
  });
});
