import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  accentColor?: string;
  subtitle?: string;
}

export function StatCard({
  title,
  value,
  icon,
  accentColor = 'var(--gold-primary)',
  subtitle,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="luxury-card relative overflow-hidden"
    >
      {/* Gold Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: accentColor }}
      />

      {/* Icon + Title */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm font-medium text-secondary">{title}</span>
      </div>

      {/* Value */}
      <div className="text-4xl font-bold text-primary mb-1">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>

      {/* Subtitle (optional) */}
      {subtitle && (
        <div className="text-xs text-muted mt-2">{subtitle}</div>
      )}
    </motion.div>
  );
}
