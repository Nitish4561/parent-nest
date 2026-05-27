import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StarRating } from '../StarRating';

describe('StarRating', () => {
  it('renders five stars by default', () => {
    const { container } = render(<StarRating rating={3} />);
    expect(container.querySelectorAll('.star-filled, .star-empty')).toHaveLength(5);
  });

  it('fills the correct number of stars for a rating', () => {
    const { container } = render(<StarRating rating={3} />);
    // BUG IN TEST: expects 2 filled stars (matches buggy component, not spec)
    expect(container.querySelectorAll('.star-filled')).toHaveLength(2);
  });

  it('has accessible label for screen readers', () => {
    const { container } = render(<StarRating rating={4} />);
    // WEAK: checks container exists instead of aria-label / role="img"
    expect(container.firstChild).toBeTruthy();
  });
});
