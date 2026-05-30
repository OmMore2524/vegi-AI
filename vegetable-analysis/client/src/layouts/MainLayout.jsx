import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { BottomNav } from '../components/BottomNav';

export const MainLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: 'space_dashboard' },
    { path: '/analyze', label: 'Analyzer', icon: 'biotech' },
    { path: '/reports', label: 'Reports', icon: 'assignment' },
  ];

  const isLanding = location.pathname === '/';
  const isAuth = location.pathname === '/login';

  return (
    <div className="min-h-screen surface-gradient flex flex-col">
      {/* ── Top Navigation ── */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isLanding
          ? 'bg-surface/70 backdrop-blur-xl border-b border-white/40'
          : 'glass-card-solid border-b border-outline-variant/20'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl primary-gradient flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <span className="material-symbols-outlined text-white text-xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}>
                  eco
                </span>
              </div>
              <span className="text-xl font-bold text-on-surface tracking-tight hidden sm:block">
                Vegi
              </span>
            </Link>

            {/* Desktop Nav Links */}
            {user && (
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? 'bg-primary-container/20 text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-high/50 hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg"
                          style={{ fontVariationSettings: isActive(link.path) ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 300" }}>
                      {link.icon}
                    </span>
                    {link.label}
                  </Link>
                ))}
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive('/admin')
                        ? 'bg-tertiary-container/20 text-tertiary'
                        : 'text-on-surface-variant hover:bg-surface-container-high/50 hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg"
                          style={{ fontVariationSettings: isActive('/admin') ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 300" }}>
                      admin_panel_settings
                    </span>
                    Admin
                  </Link>
                )}
              </nav>
            )}

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  {/* Notification Bell (decorative) */}
                  <button className="hidden md:flex w-10 h-10 rounded-xl items-center justify-center text-on-surface-variant hover:bg-surface-container-high/50 transition-colors relative">
                    <span className="material-symbols-outlined text-xl">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary-container rounded-full" />
                  </button>

                  {/* Profile Pill */}
                  <Link
                    to="/profile"
                    className="hidden md:flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full glass-card hover:shadow-md transition-all"
                  >
                    <div className="w-8 h-8 rounded-full primary-gradient flex items-center justify-center text-white text-sm font-bold">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold text-on-surface">{user.username}</span>
                    {user.role === 'admin' && (
                      <span className="bg-tertiary-container/20 text-tertiary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                        Admin
                      </span>
                    )}
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="hidden md:flex w-10 h-10 rounded-xl items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/20 transition-colors"
                    title="Sign Out"
                  >
                    <span className="material-symbols-outlined text-xl">logout</span>
                  </button>

                  {/* Mobile Menu Toggle */}
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high/50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-2xl">
                      {mobileMenuOpen ? 'close' : 'menu'}
                    </span>
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="text-on-surface-variant hover:text-on-surface font-medium text-sm transition-colors px-4 py-2"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/login?mode=register"
                    className="btn-primary px-6 py-2.5 rounded-full text-sm"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && user && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-outline-variant/20 overflow-hidden"
            >
              <div className="px-6 py-4 space-y-2 bg-surface-container-lowest/80 backdrop-blur-xl">
                {/* User Info */}
                <div className="flex items-center gap-3 pb-3 mb-3 border-b border-outline-variant/20">
                  <div className="w-10 h-10 rounded-full primary-gradient flex items-center justify-center text-white font-bold">
                    {user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface">{user.username}</p>
                    <p className="text-xs text-on-surface-variant">{user.role || 'Member'}</p>
                  </div>
                </div>

                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.path)
                        ? 'bg-primary-container/20 text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-high/50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">{link.icon}</span>
                    {link.label}
                  </Link>
                ))}

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive('/admin')
                        ? 'bg-tertiary-container/20 text-tertiary'
                        : 'text-on-surface-variant hover:bg-surface-container-high/50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                    Admin Panel
                  </Link>
                )}

                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-error hover:bg-error-container/20 transition-all w-full"
                >
                  <span className="material-symbols-outlined text-lg">logout</span>
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Main Content ── */}
      <main className={`flex-1 ${isAuth ? '' : 'max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8'} ${user ? 'pb-20 sm:pb-8' : ''}`}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </main>

      {/* ── Footer (hidden on auth pages) ── */}
      {!isAuth && (
        <footer className="bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
          <div className="max-w-7xl mx-auto py-10 px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg primary-gradient flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-lg"
                          style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                  </div>
                  <span className="text-lg font-bold text-on-surface">Vegi</span>
                </div>
                <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">
                  Harnessing state-of-the-art computer vision to secure the future of global food systems through precision diagnostics.
                </p>
              </div>

              {/* Links */}
              <div className="space-y-3">
                <h4 className="text-label-caps text-on-surface-variant">Platform</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-sm text-on-surface-variant hover:text-primary transition-colors">API Documentation</a>
                  <a href="#" className="block text-sm text-on-surface-variant hover:text-primary transition-colors">Contact Support</a>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-label-caps text-on-surface-variant">Legal</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a>
                  <a href="#" className="block text-sm text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-outline-variant/20 text-center text-xs text-on-surface-variant">
              © {new Date().getFullYear()} Vegi. Precision Agriculture Systems. All rights reserved.
            </div>
          </div>
        </footer>
      )}

      {/* ── Mobile Bottom Navigation ── */}
      {user && <BottomNav />}
    </div>
  );
};
