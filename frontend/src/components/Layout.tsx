import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Header from './Header';

export const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-page)' }}>
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <div
        className="min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? '260px' : '72px' }}
      >
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside
      className="fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300"
      style={{
        width: isOpen ? '260px' : '72px',
        background: 'var(--bg-white)',
        borderRight: '1px solid var(--border)'
      }}
    >
      {/* Logo */}
      <div className="h-20 flex items-center justify-between px-5">
        <Link to="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
          >
            <span className="text-white font-bold text-lg">A</span>
          </div>
          {isOpen && (
            <span className="text-xl font-bold whitespace-nowrap" style={{ color: 'var(--text-dark)' }}>ATLAS</span>
          )}
        </Link>
      </div>

      {/* Toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full flex items-center justify-center shadow-md z-40"
        style={{ background: 'var(--bg-white)', border: '1px solid var(--border)' }}
      >
        <ChevronLeft
          size={14}
          style={{
            color: 'var(--text-muted)',
            transform: isOpen ? 'rotate(0deg)' : 'rotate(180deg)',
            transition: 'transform 0.3s'
          }}
        />
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-hidden">
        <NavLink to="/dashboard" label="Dashboard" active={isActive('/dashboard')} collapsed={!isOpen} />
        <NavLink to="/dashboard/map" label="Risk Map" active={isActive('/dashboard/map')} collapsed={!isOpen} />
        <NavLink to="/dashboard/markets" label="Markets" active={isActive('/dashboard/markets')} collapsed={!isOpen} />
        <NavLink to="/dashboard/simulator" label="Simulator" active={isActive('/dashboard/simulator')} collapsed={!isOpen} />
        <NavLink to="/dashboard/portfolio" label="Portfolio" active={isActive('/dashboard/portfolio')} collapsed={!isOpen} />
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <NavLink to="/settings" label="Settings" active={isActive('/settings')} collapsed={!isOpen} />
        <button
          onClick={handleLogout}
          className={`w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-medium mt-1 transition-colors hover:bg-[var(--bg-muted)] ${!isOpen ? 'justify-center' : ''}`}
          style={{ color: 'var(--text-muted)' }}
          title="Log out"
        >
          {isOpen ? 'Log out' : '→'}
        </button>
      </div>
    </aside>
  );
};

const NavLink = ({ to, label, active, collapsed }: { to: string; label: string; active: boolean; collapsed: boolean }) => (
  <Link
    to={to}
    className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${collapsed ? 'justify-center' : ''}`}
    style={{
      background: active ? 'var(--bg-accent)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--text-body)',
    }}
    title={collapsed ? label : undefined}
  >
    {collapsed ? label.charAt(0) : label}
  </Link>
);
