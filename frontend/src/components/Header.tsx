import { useState, useEffect } from "react";
import { Sun, Moon, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

interface Notification {
  id: number;
  title: string;
  time: string;
  type: 'alert' | 'news' | 'update';
}

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: "Russia-Ukraine conflict update", time: "5m", type: "alert" },
    { id: 2, title: "NIFTY 50 crosses 24,500", time: "15m", type: "news" },
  ]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/events');
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setNotifications(data.slice(0, 3).map((e: { id: number; title: string; time: string; impact: string }) => ({
              id: e.id,
              title: e.title.slice(0, 60) + (e.title.length > 60 ? '...' : ''),
              time: e.time,
              type: e.impact === 'danger' ? 'alert' : e.impact === 'success' ? 'news' : 'update'
            })));
          }
        }
      } catch { /* keep defaults */ }
    };
    fetchNews();
  }, []);

  const clearNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Markets', path: '/dashboard/markets' },
    { name: 'Risk Map', path: '/dashboard/map' },
    { name: 'Simulator', path: '/dashboard/simulator' },
    { name: 'Portfolio', path: '/dashboard/portfolio' },
  ];

  return (
    <header className="sticky top-0 z-20 px-6 py-4" style={{ background: 'var(--bg-page)' }}>
      {/* Animated Flowing Border Header */}
      <div
        className="relative py-3 px-6 flex items-center justify-between rounded-full overflow-visible group"
        style={{ background: 'var(--bg-white)' }}
      >
        {/* Animated Flowing Border */}
        <div className="pointer-events-none absolute inset-0 z-0 rounded-full" style={{
          border: '3px solid transparent',
          background: 'linear-gradient(270deg, #1e3a5f, #0d9488, #10b981, #0d9488, #1e3a5f)',
          backgroundSize: '400% 400%',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          animation: 'borderFlow 8s ease-in-out infinite'
        }} />

        {/* Content */}
        <div className="relative z-10 flex w-full items-center justify-between">
          {/* Left - Nav Links */}
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: location.pathname === link.path ? 'var(--bg-accent)' : 'transparent',
                  color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-muted)'
                }}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 rounded-xl transition-all"
                style={{
                  background: showNotifications ? 'var(--bg-accent)' : 'transparent',
                  color: showNotifications ? 'var(--accent)' : 'var(--text-body)'
                }}
              >
                <Bell size={20} />
                {notifications.length > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: '#ef4444', fontSize: '10px' }}
                  >
                    {notifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div
                    className="absolute right-0 top-14 w-80 rounded-2xl shadow-xl z-50 overflow-hidden"
                    style={{ background: 'var(--bg-white)', border: '1px solid var(--border)' }}
                  >
                    <div className="px-4 py-3 flex items-center justify-between" style={{ background: 'var(--bg-muted)' }}>
                      <span className="font-semibold" style={{ color: 'var(--text-dark)' }}>Notifications</span>
                      {notifications.length > 0 && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: 'var(--danger-bg)', color: 'var(--danger)' }}>
                          {notifications.length} new
                        </span>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>All caught up!</div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className="px-4 py-3 flex items-start gap-3 border-b hover:bg-[var(--bg-muted)] transition-colors"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            <div
                              className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                              style={{ background: notif.type === 'alert' ? '#ef4444' : notif.type === 'news' ? '#22c55e' : '#eab308' }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium leading-snug" style={{ color: 'var(--text-dark)' }}>{notif.title}</p>
                              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{notif.time} ago</p>
                            </div>
                            <button
                              onClick={() => clearNotification(notif.id)}
                              className="text-lg leading-none hover:opacity-60"
                              style={{ color: 'var(--text-muted)' }}
                            >×</button>
                          </div>
                        ))
                      )}
                    </div>
                    <button
                      onClick={() => { navigate('/dashboard'); setShowNotifications(false); }}
                      className="w-full px-4 py-3 text-sm font-medium text-center transition-colors hover:bg-[var(--bg-muted)]"
                      style={{ color: 'var(--accent)', borderTop: '1px solid var(--border)' }}
                    >
                      View all news →
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl transition-all hover:bg-[var(--bg-muted)]"
              style={{ color: 'var(--text-body)' }}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Divider */}
            <div className="w-px h-8 mx-2" style={{ background: 'var(--border)' }} />

            {/* User */}
            {user && (
              <button
                onClick={() => navigate('/settings')}
                className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-xl hover:bg-[var(--bg-muted)] transition-all"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--text-dark)' }}>{user.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>View profile</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Animation Keyframes */}
        <style>{`
          @keyframes borderFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </div>
    </header>
  );
};

export default Header;