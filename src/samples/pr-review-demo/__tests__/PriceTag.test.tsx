import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PriceTag, formatPrice } from '../PriceTag';

describe('PriceTag', () => {
  it('displays INR formatted price', () => {
    render(<PriceTag amount={1000} />);
    // BUG IN TEST: asserts wrong business value (₹10 instead of ₹1000)
    expect(screen.getByTestId('price-tag')).toHaveTextContent('₹10');
  });

  it('formatPrice handles zero', () => {
    expect(formatPrice(0)).toBe('₹0');
  });

  it('formatPrice supports USD', () => {
    expect(formatPrice(50, 'USD')).toBe('50 USD');
  });

  // GAP: no test for negative amounts or NaN
});
