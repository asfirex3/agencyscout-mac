import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-xl"
    >
      <h2 className="heading-2 mb-xs">{title}</h2>
      {subtitle && <p className="text-secondary text-sm">{subtitle}</p>}
    </motion.div>
  );
}