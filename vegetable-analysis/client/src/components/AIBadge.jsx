export const AIBadge = ({
  text = 'AI ENGINE ACTIVE',
  variant = 'active',
  className = '',
}) => {
  const variants = {
    active: 'bg-primary/10 text-primary border-primary/20',
    warning: 'bg-tertiary-container/20 text-tertiary border-tertiary/20',
    error: 'bg-error-container/30 text-error border-error/20',
    neutral: 'bg-surface-container-high text-on-surface-variant border-outline-variant/30',
  };

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-4 py-2 rounded-full
        border backdrop-blur-md text-xs font-bold tracking-wider
        ${variants[variant] || variants.active}
        ${className}
      `}
    >
      <span className={`w-2 h-2 rounded-full ${
        variant === 'active' ? 'bg-primary animate-glow' :
        variant === 'warning' ? 'bg-tertiary' :
        variant === 'error' ? 'bg-error' : 'bg-outline'
      }`} />
      <span className="font-geist uppercase tracking-widest">{text}</span>
    </div>
  );
};
