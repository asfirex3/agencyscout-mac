import type { InputHTMLAttributes, ChangeEvent } from 'react';

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: string;
  onValueChange?: (value: string) => void;
}

export function SearchInput({
  icon = '🔍',
  placeholder = 'Suchen...',
  onValueChange,
  onChange,
  ...props
}: SearchInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e);
    onValueChange?.(e.target.value);
  };

  return (
    <div className="relative">
      {/* Icon */}
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg pointer-events-none">
        {icon}
      </span>

      {/* Input */}
      <input
        type="text"
        className="luxury-input w-full pl-10 pr-4 py-2.5"
        placeholder={placeholder}
        onChange={handleChange}
        {...props}
      />
    </div>
  );
}
