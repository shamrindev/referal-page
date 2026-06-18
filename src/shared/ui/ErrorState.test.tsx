import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ErrorState } from './ErrorState';

describe('ErrorState', () => {
  it('отображает заголовок и описание', () => {
    render(<ErrorState title="Oops" description="try again" />);
    expect(screen.getByText('Oops')).toBeInTheDocument();
    expect(screen.getByText('try again')).toBeInTheDocument();
  });

  it('вызывает onRetry, когда нажата кнопка повтора', async () => {
    const onRetry = vi.fn();
    render(<ErrorState title="Failed" onRetry={onRetry} retryLabel="Retry" />);

    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('опускает кнопку повтора, когда обработчик не передан', () => {
    render(<ErrorState title="Failed" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
