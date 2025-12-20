import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, LineChart, Sliders, Sun, Moon, TrendingUp, TrendingDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { DotGrid } from '../components/DotGrid';

export const LandingPage = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen relative" style={{ background: 'var(--bg-page)' }}>
            <DotGrid
                dotSize={1.5}
                gap={32}
                baseColor={theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
                hoverColor="rgba(99, 102, 241, 0.6)"
                proximity={150}
            />

            {/* Navbar */}
            <nav className="navbar">
                <div className="container flex items-center justify-between h-16">
                    <div className="flex items-center gap-2.5">
                        <img src="/logo.svg" alt="Atlas" className="w-9 h-9" />
                        <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-dark)' }}>
                            ATLAS
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>
                        <button className="btn btn-secondary px-5 py-2.5 text-sm font-medium" onClick={() => navigate('/login')}>
                            Log In
                        </button>
                        <button className="btn btn-primary px-5 py-2.5 text-sm font-semibold shadow-lg" onClick={() => navigate('/signup')}>
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 shadow-sm" style={{ background: 'var(--bg-accent)', color: 'var(--accent)' }}>
                        <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }}></span>
                        <span className="text-xs font-bold uppercase tracking-wider">Now Tracking 195 Countries</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight" style={{ color: 'var(--text-dark)' }}>
                        Geopolitical Risk<br />
                        <span className="gradient-text">Analysis Platform</span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-10" style={{ color: 'var(--text-body)' }}>
                        Monitor global events. Analyze market impact.
                        Make data-driven decisions with ATLAS.
                    </p>

                    {/* CTA */}
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
                        <button
                            className="btn btn-lg btn-primary group px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl"
                            onClick={() => navigate('/dashboard')}
                        >
                            Open Dashboard
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Dashboard Preview */}
                <div className="dashboard-preview max-w-6xl mx-auto mt-16 shadow-2xl">
                    <div className="dashboard-preview-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <div className="dashboard-preview-content">
                        <DashboardPreviewContent />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-dark)' }}>
                        Core Features
                    </h2>
                    <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
                        Built for analysts, traders, and decision makers
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<MapPin className="w-6 h-6" />}
                        title="Region Tracking"
                        description="Monitor geopolitical events across Asia, Europe, Americas, Middle East, and Africa with risk scoring."
                    />
                    <FeatureCard
                        icon={<LineChart className="w-6 h-6" />}
                        title="Market Data"
                        description="View NIFTY, SENSEX, commodities, and forex rates. Correlate market movements with global events."
                    />
                    <FeatureCard
                        icon={<Sliders className="w-6 h-6" />}
                        title="Scenario Testing"
                        description="Model what-if scenarios. See projected impact on indices and sectors before events unfold."
                    />
                </div>
            </section>

            {/* Footer */}
            <footer className="max-w-7xl mx-auto px-6 py-8 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="text-center text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                    © 2025 ATLAS
                </div>
            </footer>
        </div>
    );
};

const DashboardPreviewContent = () => (
    <div className="flex flex-col gap-4">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-3">
            <MiniStatCard label="NIFTY 50" value="24,548" change="-0.32%" down />
            <MiniStatCard label="SENSEX" value="80,845" change="-0.28%" down />
            <MiniStatCard label="India VIX" value="13.8" change="+1.5%" />
            <MiniStatCard label="USD/INR" value="84.92" change="+0.05%" />
        </div>

        {/* Content Row */}
        <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 rounded-xl p-4 shadow-sm" style={{ background: 'var(--bg-muted)' }}>
                <div className="text-xs mb-2 font-semibold" style={{ color: 'var(--text-muted)' }}>Risk Map</div>
                <div className="h-24 rounded-lg opacity-60 shadow-inner" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}></div>
            </div>
            <div className="rounded-xl p-4 shadow-sm" style={{ background: 'var(--bg-muted)' }}>
                <div className="text-xs mb-2 font-semibold" style={{ color: 'var(--text-muted)' }}>Events</div>
                <div className="flex flex-col gap-2">
                    <div className="h-2 rounded" style={{ background: 'var(--border)', width: '90%' }}></div>
                    <div className="h-2 rounded" style={{ background: 'var(--border)', width: '75%' }}></div>
                    <div className="h-2 rounded" style={{ background: 'var(--border)', width: '85%' }}></div>
                </div>
            </div>
        </div>
    </div>
);

const MiniStatCard = ({ label, value, change, down }: { label: string; value: string; change: string; down?: boolean }) => (
    <div className="rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow" style={{ background: 'var(--bg-muted)' }}>
        <div className="text-xs mb-1 font-semibold" style={{ color: 'var(--text-muted)' }}>{label}</div>
        <div className="flex items-baseline justify-between">
            <span className="font-bold text-sm" style={{ color: 'var(--text-dark)' }}>{value}</span>
            <span className="text-xs font-semibold flex items-center gap-1" style={{ color: down ? 'var(--danger)' : 'var(--success)' }}>
                {down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                {change}
            </span>
        </div>
    </div>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
    <div className="card card-hover p-8 transition-all duration-300">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'var(--bg-accent)', color: 'var(--accent)' }}>
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-dark)' }}>{title}</h3>
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{description}</p>
    </div>
);
