import { forwardRef } from 'react';

interface DropdownProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Dropdown = forwardRef<HTMLSelectElement, DropdownProps>(
  ({ label, options, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col space-y-xs">
        {label && (
          <label className="text-sm font-medium text-secondary">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`luxury-input ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

Dropdown.displayName = 'Dropdown';