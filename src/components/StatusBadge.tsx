import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

const statusBadgeVariants = cva(
  'inline-flex items-center px-md gap-xs font-medium text-xs uppercase tracking-wider',
  {
    variants: {
      variant: {
        agency: 'bg-gold-primary text-bg-primary',
        free: 'bg-success text-text-primary',
        unsure: 'bg-warning text-text-primary',
        error: 'bg-error text-text-primary',
        success: 'bg-success text-text-primary',
        info: 'bg-info text-text-primary',
        warning: 'bg-warning text-text-primary',
      },
    },
    defaultVariants: {
      variant: 'agency',
    },
  }
);

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  children: React.ReactNode;
}

export function StatusBadge({ variant, children }: StatusBadgeProps) {
  return <span className={statusBadgeVariants({ variant })}>{children}</span>;
}
