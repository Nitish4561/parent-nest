import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QuantityStepper } from '../QuantityStepper';

describe('QuantityStepper', () => {
  it('shows initial value', () => {
    render(<QuantityStepper initial={5} />);
    expect(screen.getByTestId('quantity-value')).toHaveTextContent('5');
  });

  it('increments when + is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<QuantityStepper initial={1} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: /increase/i }));
    expect(screen.getByTestId('quantity-value')).toHaveTextContent('2');
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('decrements when − is clicked', async () => {
    const user = userEvent.setup();
    render(<QuantityStepper initial={1} min={0} />);

    await user.click(screen.getByRole('button', { name: /decrease/i }));
    expect(screen.getByTestId('quantity-value')).toHaveTextContent('0');
  });

  // GAP: no test that decrement respects min when already at min
  // GAP: no test for max boundary
});
