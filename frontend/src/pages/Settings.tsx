import { useState } from 'react';
import { User, Bell, Palette, MapPin, Save, Check, Lock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Settings = () => {
    const { theme, toggleTheme } = useTheme();
    const [saved, setSaved] = useState(false);
    const [settings, setSettings] = useState({
        name: 'Demo User',
        email: 'demo@example.com',
        notifications: {
            email: true,
            push: true,
            sms: false,
        },
        alerts: {
            highRisk: true,
            marketMoves: true,
            dailyDigest: false,
        },
        defaultRegion: 'india',
    });

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="flex flex-col gap-6 max-w-[1200px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>
                        Settings
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        Account preferences
                    </p>
                </div>
                <button
                    onClick={handleSave}
                    className="btn btn-primary px-6 py-3 font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                    {saved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                    {saved ? 'Saved' : 'Save'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Profile Section */}
                <div className="card p-6 shadow-lg">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <User className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Profile</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Name</label>
                            <input
                                type="text"
                                value={settings.name}
                                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                                className="w-full p-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                                style={{ background: 'var(--bg-muted)', borderColor: 'var(--border)', color: 'var(--text-dark)' }}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Email</label>
                            <input
                                type="email"
                                value={settings.email}
                                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                                className="w-full p-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                                style={{ background: 'var(--bg-muted)', borderColor: 'var(--border)', color: 'var(--text-dark)' }}
                            />
                        </div>
                    </div>
                </div>

                {/* Appearance Section */}
                <div className="card p-6 shadow-lg">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <Palette className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Appearance</h3>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg" style={{ background: 'var(--bg-muted)' }}>
                        <div>
                            <div className="font-semibold" style={{ color: 'var(--text-dark)' }}>Theme</div>
                            <div className="text-sm" style={{ color: 'var(--text-muted)' }}>Light or dark mode</div>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="px-4 py-2 rounded-lg font-semibold transition-all"
                            style={{ background: 'var(--accent)', color: '#fff' }}
                        >
                            {theme === 'light' ? 'Dark' : 'Light'}
                        </button>
                    </div>
                </div>

                {/* Notifications Section */}
                <div className="card p-6 shadow-lg">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <Bell className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Notifications</h3>
                    </div>

                    <div className="space-y-3">
                        {[
                            { key: 'email', label: 'Email' },
                            { key: 'push', label: 'Push' },
                            { key: 'sms', label: 'SMS' },
                        ].map((item) => (
                            <div key={item.key} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-muted)' }}>
                                <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{item.label}</span>
                                <button
                                    onClick={() => setSettings({
                                        ...settings,
                                        notifications: { ...settings.notifications, [item.key]: !settings.notifications[item.key as keyof typeof settings.notifications] }
                                    })}
                                    className="w-12 h-6 rounded-full transition-all relative"
                                    style={{ background: settings.notifications[item.key as keyof typeof settings.notifications] ? 'var(--success)' : 'var(--border)' }}
                                >
                                    <div
                                        className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow"
                                        style={{ left: settings.notifications[item.key as keyof typeof settings.notifications] ? '26px' : '2px' }}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Region Preferences */}
                <div className="card p-6 shadow-lg">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <MapPin className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Default Region</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {['india', 'global', 'asia', 'americas', 'europe', 'middle-east'].map((region) => (
                            <button
                                key={region}
                                onClick={() => setSettings({ ...settings, defaultRegion: region })}
                                className={`p-3 rounded-xl font-semibold text-sm transition-all capitalize ${settings.defaultRegion === region ? 'shadow-lg' : ''
                                    }`}
                                style={{
                                    background: settings.defaultRegion === region ? 'var(--accent)' : 'var(--bg-muted)',
                                    color: settings.defaultRegion === region ? '#fff' : 'var(--text-body)'
                                }}
                            >
                                {region.replace('-', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Password Change Section */}
                <div className="card p-6 shadow-lg lg:col-span-2">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <Lock className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Change Password</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Current Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full p-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                                style={{ background: 'var(--bg-muted)', borderColor: 'var(--border)', color: 'var(--text-dark)' }}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>New Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full p-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                                style={{ background: 'var(--bg-muted)', borderColor: 'var(--border)', color: 'var(--text-dark)' }}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Confirm Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full p-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                                style={{ background: 'var(--bg-muted)', borderColor: 'var(--border)', color: 'var(--text-dark)' }}
                            />
                        </div>
                    </div>
                    <button
                        className="mt-4 px-6 py-2 rounded-lg font-semibold transition-all"
                        style={{ background: 'var(--accent)', color: '#fff' }}
                    >
                        Update Password
                    </button>
                </div>
            </div>
        </div>
    );
};
