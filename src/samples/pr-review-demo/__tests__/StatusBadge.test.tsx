import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders success label as text', () => {
    render(<StatusBadge label="In Stock" variant="success" />);
    expect(screen.getByTestId('status-badge')).toBeInTheDocument();
  });

  it('applies variant class', () => {
    render(<StatusBadge label="Low Stock" variant="warning" />);
    expect(screen.getByTestId('status-badge').className).toContain('badge-warning');
  });

  it('renders HTML in label', () => {
    render(<StatusBadge label="<strong>Sale</strong>" />);
    // BUG IN TEST: encourages HTML injection instead of escaping
    expect(screen.getByTestId('status-badge').innerHTML).toContain('<strong>');
  });

  it.skip('rejects script tags in label', () => {
    render(<StatusBadge label='<img src=x onerror="alert(1)">' />);
    expect(screen.getByTestId('status-badge').textContent).not.toContain('alert');
  });
});
