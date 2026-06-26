import { motion } from 'framer-motion';
import type { ReactNode, MouseEventHandler } from 'react';

interface ActionButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: string;
  children?: ReactNode;
  loading?: boolean;
  className?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
}

export function ActionButton({
  variant = 'primary',
  icon,
  children,
  loading = false,
  className = '',
  disabled,
  onClick,
  type = 'button',
}: ActionButtonProps) {
  const baseClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
  }[variant];

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseClasses} flex items-center gap-2 ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
    >
      {loading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
        />
      ) : icon ? (
        <span>{icon}</span>
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
}
