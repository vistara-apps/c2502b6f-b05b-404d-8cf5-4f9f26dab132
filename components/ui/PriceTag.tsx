'use client';

interface PriceTagProps {
  amount: number;
  variant?: 'default' | 'discounted' | 'promoted';
  originalAmount?: number;
}

export function PriceTag({ amount, variant = 'default', originalAmount }: PriceTagProps) {
  const variantStyles = {
    default: 'text-fg',
    discounted: 'text-success',
    promoted: 'text-accent',
  };

  return (
    <div className="flex items-center gap-2">
      {originalAmount && variant !== 'default' && (
        <span className="text-sm text-muted line-through">
          ${originalAmount.toFixed(2)}
        </span>
      )}
      <span className={`font-semibold ${variantStyles[variant]}`}>
        ${amount.toFixed(2)}
      </span>
    </div>
  );
}
