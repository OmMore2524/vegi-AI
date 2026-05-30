import { motion } from 'framer-motion';

export const GlassCard = ({
  children,
  className = '',
  variant = 'default',
  hover = true,
  animate = true,
  delay = 0,
  onClick,
  ...props
}) => {
  const variants = {
    default: 'glass-card',
    solid: 'glass-card-solid',
    floating: 'glass-floating',
  };

  const baseClass = variants[variant] || variants.default;
  const hoverClass = hover ? 'hover:-translate-y-0.5 hover:shadow-lg' : '';

  const content = (
    <div
      className={`${baseClass} rounded-3xl p-6 transition-all duration-300 ${hoverClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
};
