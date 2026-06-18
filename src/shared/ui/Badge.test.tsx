import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('отображает дочерние элементы', () => {
    render(<Badge color="text.primary">Paid</Badge>);
    expect(screen.getByText('Paid')).toBeInTheDocument();
  });
});
