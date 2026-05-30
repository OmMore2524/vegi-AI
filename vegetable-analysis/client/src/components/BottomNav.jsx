import { Link, useLocation } from 'react-router-dom';

const tabs = [
  { path: '/dashboard', icon: 'home', label: 'Home' },
  { path: '/analyze', icon: 'photo_camera', label: 'Scan' },
  { path: '/reports', icon: 'analytics', label: 'Analysis' },
  { path: '/reports', icon: 'history', label: 'History' },
  { path: '/profile', icon: 'person', label: 'Account' },
];

export const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card-solid border-t border-white/40 sm:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab, i) => {
          const isActive =
            location.pathname === tab.path ||
            (tab.label === 'Scan' && location.pathname === '/analyze');

          // Make the center "Scan" button special
          if (tab.label === 'Scan') {
            return (
              <Link
                key={i}
                to={tab.path}
                className="flex flex-col items-center justify-center -mt-6"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
                  isActive
                    ? 'primary-gradient text-white shadow-primary/30'
                    : 'bg-primary-container text-on-primary-container'
                }`}>
                  <span className="material-symbols-outlined text-2xl"
                        style={{ fontVariationSettings: isActive ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 300" }}>
                    {tab.icon}
                  </span>
                </div>
                <span className={`text-[10px] mt-1 font-semibold ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`}>
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={i}
              to={tab.path}
              className="flex flex-col items-center justify-center gap-0.5 py-1 px-3 transition-colors"
            >
              <span
                className={`material-symbols-outlined text-xl transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 300" }}
              >
                {tab.icon}
              </span>
              <span className={`text-[10px] font-semibold ${
                isActive ? 'text-primary' : 'text-on-surface-variant'
              }`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
      {/* Safe area padding for iOS */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
};
