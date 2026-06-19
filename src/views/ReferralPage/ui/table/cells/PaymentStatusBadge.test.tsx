import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import messages from '../../../../../../messages/ru.json';
import { PaymentStatus } from '@/entities/Referral';
import { PaymentStatusBadge } from './PaymentStatusBadge';

function renderWithIntl(ui: ReactNode) {
  return render(
    <NextIntlClientProvider locale="ru" messages={messages}>
      {ui}
    </NextIntlClientProvider>,
  );
}

describe('PaymentStatusBadge', () => {
  it('отображает локализованную метку "paid"', () => {
    renderWithIntl(<PaymentStatusBadge status={PaymentStatus.Paid} />);
    expect(screen.getByText('Оплачено')).toBeInTheDocument();
  });

  it('отображает локализованную метку "churned"', () => {
    renderWithIntl(<PaymentStatusBadge status={PaymentStatus.Churned} />);
    expect(screen.getByText('Отключившийся')).toBeInTheDocument();
  });
});
