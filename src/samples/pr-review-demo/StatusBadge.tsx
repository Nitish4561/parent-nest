export type BadgeVariant = 'success' | 'warning' | 'error';

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const variantClass: Record<BadgeVariant, string> = {
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
};

export function StatusBadge({ label, variant = 'success' }: StatusBadgeProps) {
  const className = variantClass[variant];

  // BUG: XSS risk — renders raw HTML from label
  return (
    <span
      className={`status-badge ${className}`}
      data-testid="status-badge"
      dangerouslySetInnerHTML={{ __html: label }}
    />
  );
}
