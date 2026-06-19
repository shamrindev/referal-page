import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import messages from '../../../../../../messages/ru.json';
import { CreditDateCell } from './CreditDateCell';

function renderWithIntl(ui: ReactNode) {
  return render(
    <NextIntlClientProvider locale="ru" messages={messages}>
      {ui}
    </NextIntlClientProvider>,
  );
}

describe('CreditDateCell', () => {
  it('отображает приглушённую метку «Нет», когда ничего не начислено', () => {
    renderWithIntl(<CreditDateCell iso={null} />);
    expect(screen.getByText('Нет')).toBeInTheDocument();
  });

  it('отображает короткую дату, когда дата начисления присутствует', () => {
    renderWithIntl(<CreditDateCell iso="2026-05-17T12:00:00.000Z" />);
    // dd.mm.yy — точное значение зависит от таймзоны, поэтому проверяем только формат.
    expect(screen.getByText(/\d{2}\.\d{2}\.\d{2}/)).toBeInTheDocument();
  });
});
