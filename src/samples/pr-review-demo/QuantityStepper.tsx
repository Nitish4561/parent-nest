import { useState } from 'react';

interface QuantityStepperProps {
  initial?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
}

export function QuantityStepper({
  initial = 1,
  min = 0,
  max = 99,
  onChange,
}: QuantityStepperProps) {
  const [count, setCount] = useState(initial);

  const increment = () => {
    const next = count + 1;
    if (next <= max) {
      setCount(next);
      onChange?.(next);
    }
  };

  const decrement = () => {
    const next = count - 1;
    // BUG: checks min but never returns early — still allows values below min
    if (next < min) {
      setCount(next);
    }
    setCount(next);
    onChange?.(next);
  };

  return (
    <div className="quantity-stepper">
      <button type="button" aria-label="Decrease quantity" onClick={decrement}>
        −
      </button>
      <span data-testid="quantity-value">{count}</span>
      <button type="button" aria-label="Increase quantity" onClick={increment}>
        +
      </button>
    </div>
  );
}
