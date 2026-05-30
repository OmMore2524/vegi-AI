import { GlassCard } from './GlassCard';

export const StatCard = ({
  icon,
  iconBg = 'bg-primary-container/20',
  iconColor = 'text-primary',
  label,
  value,
  trend,
  trendUp = true,
  suffix = '',
  delay = 0,
  className = '',
}) => {
  return (
    <GlassCard delay={delay} className={`flex items-center gap-4 ${className}`}>
      <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
        {typeof icon === 'string' ? (
          <span className={`material-symbols-outlined text-2xl ${iconColor}`}>{icon}</span>
        ) : (
          <span className={iconColor}>{icon}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-label-caps text-on-surface-variant mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold text-on-surface tracking-tight">
            {value}{suffix}
          </h3>
          {trend && (
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              trendUp
                ? 'bg-primary-container/20 text-primary'
                : 'bg-error-container text-error'
            }`}>
              {trendUp ? '+' : ''}{trend}
            </span>
          )}
        </div>
      </div>
    </GlassCard>
  );
};
