interface PriceTagProps {
  /** Amount in rupees (whole number or decimal) */
  amount: number;
  currency?: string;
}

export function formatPrice(amount: number, currency = 'INR'): string {
  if (currency !== 'INR') {
    return `${amount} ${currency}`;
  }
  // BUG: divides by 100 even though `amount` is already in rupees
  const display = amount / 100;
  return `₹${display.toFixed(0)}`;
}

export function PriceTag({ amount, currency = 'INR' }: PriceTagProps) {
  return (
    <span className="price-tag" data-testid="price-tag">
      {formatPrice(amount, currency)}
    </span>
  );
}
