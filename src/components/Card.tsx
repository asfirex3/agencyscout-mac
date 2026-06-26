import { forwardRef } from 'react';
import type { ReactNode } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, subtitle, action, children, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`luxury-card ${className}`}
        {...props}
      >
        {(title || subtitle || action) && (
          <div className="flex justify-between items-start mb-lg">
            <div>
              {title && (
                <h3 className="heading-3 mb-xs">{title}</h3>
              )}
              {subtitle && (
                <p className="text-secondary text-sm">{subtitle}</p>
              )}
            </div>
            {action && <div>{action}</div>}
          </div>
        )}
        <div>{children}</div>
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };