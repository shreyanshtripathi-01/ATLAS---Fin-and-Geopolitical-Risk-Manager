import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Globe2, TrendingUp, Activity, Settings, Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Layout = () => {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-page)' }}>
      <Sidebar />
      <main className="lg:ml-[260px] min-h-screen p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="sidebar hidden lg:flex">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-8">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: 'var(--accent)' }}
        >
          <Zap className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-semibold" style={{ color: 'var(--text-dark)' }}>
          GeoEcon<span style={{ color: 'var(--accent)' }}>AI</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        <NavLink to="/dashboard" icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" active={isActive('/dashboard')} />
        <NavLink to="/dashboard/map" icon={<Globe2 className="w-5 h-5" />} label="Risk Map" active={isActive('/dashboard/map')} />
        <NavLink to="/dashboard/markets" icon={<TrendingUp className="w-5 h-5" />} label="Markets" active={isActive('/dashboard/markets')} />
        <NavLink to="/dashboard/simulator" icon={<Activity className="w-5 h-5" />} label="Simulator" active={isActive('/dashboard/simulator')} />
      </nav>

      {/* Footer */}
      <div className="pt-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
        <NavLink to="/settings" icon={<Settings className="w-5 h-5" />} label="Settings" active={false} />
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
};

const NavLink = ({ to, icon, label, active }: { to: string; icon: React.ReactNode; label: string; active: boolean }) => (
  <Link to={to} className={`nav-link ${active ? 'active' : ''}`}>
    {icon}
    <span>{label}</span>
  </Link>
);
