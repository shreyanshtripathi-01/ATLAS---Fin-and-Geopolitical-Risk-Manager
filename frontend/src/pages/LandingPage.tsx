import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, BarChart3, Shield, Sun, Moon, TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { DotGrid } from '../components/DotGrid';

export const LandingPage = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-page)', position: 'relative' }}>
            {/* Dot Grid Background */}
            <DotGrid
                dotSize={1.5}
                gap={32}
                baseColor={theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
                hoverColor="rgba(37, 99, 235, 0.6)"
                proximity={150}
            />
            {/* Navbar */}
            <nav className="navbar">
                <div className="container flex items-center justify-between h-16">
                    <div className="flex items-center gap-2.5">
                        <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{ background: 'var(--accent)' }}
                        >
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-semibold" style={{ color: 'var(--text-dark)' }}>
                            Atlas<span style={{ color: 'var(--accent)' }}>.ai</span>
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate('/login')}
                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                        >
                            Log In
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/signup')}
                            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                        >
                            Sign Up Free
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '4rem 1.5rem 2rem'
            }}>
                <div style={{
                    textAlign: 'center',
                    maxWidth: '750px',
                    margin: '0 auto'
                }}>
                    {/* Badge */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.375rem 0.875rem',
                        background: 'var(--bg-accent)',
                        color: 'var(--accent)',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1.5rem'
                    }}>
                        <span style={{
                            width: '8px',
                            height: '8px',
                            background: 'var(--success)',
                            borderRadius: '50%',
                            animation: 'pulse 2s ease-in-out infinite'
                        }}></span>
                        <span>Live Intelligence Platform</span>
                    </div>

                    {/* Heading */}
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: '-0.03em',
                        color: 'var(--text-dark)',
                        marginBottom: '1.5rem'
                    }}>
                        Geopolitical Risk,<br />
                        <span style={{
                            background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>Simplified.</span>
                    </h1>

                    {/* Subheading */}
                    <p style={{
                        fontSize: '1.125rem',
                        lineHeight: 1.7,
                        color: 'var(--text-body)',
                        maxWidth: '580px',
                        margin: '0 auto 2rem'
                    }}>
                        India's first platform combining geopolitical events, market analytics,
                        and historical patterns — powered by DevOps automation.
                    </p>

                    {/* CTA */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        marginBottom: '3rem'
                    }}>
                        <button
                            className="btn btn-lg btn-primary"
                            onClick={() => navigate('/dashboard')}
                            style={{
                                padding: '1rem 2.5rem',
                                fontSize: '1rem',
                                fontWeight: 600
                            }}
                        >
                            Start Free Trial
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Dashboard Preview */}
                <div style={{
                    position: 'relative',
                    maxWidth: '900px',
                    margin: '3rem auto 0',
                    padding: '2rem',
                    background: 'var(--bg-white)',
                    border: '1px solid var(--border)',
                    borderRadius: '20px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                    overflow: 'hidden'
                }}>
                    {/* Window Dots */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '44px',
                        background: 'var(--bg-muted)',
                        borderBottom: '1px solid var(--border)'
                    }}>
                        <div style={{
                            display: 'flex',
                            gap: '8px',
                            padding: '16px 18px'
                        }}>
                            <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></span>
                            <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }}></span>
                            <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></span>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div style={{ marginTop: '3rem', width: '100%' }}>
                        <DashboardPreviewContent />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '5rem 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 className="text-heading" style={{ marginBottom: '0.75rem' }}>Everything you need to stay ahead</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
                        Real-time intelligence for informed decision making
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}>
                    <FeatureCard
                        icon={<Globe className="w-6 h-6" />}
                        title="Global Monitoring"
                        description="Track 195 countries with real-time sentiment analysis and comprehensive risk scoring."
                    />
                    <FeatureCard
                        icon={<BarChart3 className="w-6 h-6" />}
                        title="Market Impact"
                        description="See how events affect NIFTY, SENSEX, and individual stocks instantly."
                    />
                    <FeatureCard
                        icon={<Shield className="w-6 h-6" />}
                        title="Policy Simulator"
                        description="Test economic scenarios before they happen with our simulation engine."
                    />
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '2rem 1.5rem',
                borderTop: '1px solid var(--border)'
            }}>
                <div style={{ textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                    © 2024 GeoEconAI. Built with DevOps practices.
                </div>
            </footer>
        </div>
    );
};

/* Mini Dashboard Preview Inside the Floating Card */
const DashboardPreviewContent = () => (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Stats Row */}
        <div style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem'
        }}>
            <MiniStatCard label="NIFTY 50" value="24,548" change="-0.32%" down />
            <MiniStatCard label="SENSEX" value="80,845" change="-0.28%" down />
            <MiniStatCard label="India VIX" value="13.8" change="+1.5%" />
            <MiniStatCard label="USD/INR" value="84.92" change="+0.05%" />
        </div>

        {/* Content Row */}
        <div style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '1rem'
        }}>
            <div
                style={{
                    background: 'var(--bg-muted)',
                    borderRadius: '12px',
                    padding: '1rem',
                    height: '8rem'
                }}
            >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Global Risk Map
                </div>
                <div
                    style={{
                        height: '4rem',
                        borderRadius: '8px',
                        opacity: 0.5,
                        background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                    }}
                ></div>
            </div>
            <div
                style={{
                    background: 'var(--bg-muted)',
                    borderRadius: '12px',
                    padding: '1rem'
                }}
            >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Latest Events
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ height: '0.75rem', borderRadius: '4px', background: 'var(--border)', width: '90%' }}></div>
                    <div style={{ height: '0.75rem', borderRadius: '4px', background: 'var(--border)', width: '75%' }}></div>
                    <div style={{ height: '0.75rem', borderRadius: '4px', background: 'var(--border)', width: '85%' }}></div>
                </div>
            </div>
        </div>
    </div>
);

const MiniStatCard = ({ label, value, change, down }: { label: string; value: string; change: string; down?: boolean }) => (
    <div
        className="rounded-xl p-3"
        style={{ background: 'var(--bg-muted)' }}
    >
        <div className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
        <div className="flex items-baseline justify-between">
            <span className="font-semibold" style={{ color: 'var(--text-dark)' }}>{value}</span>
            <span
                className="text-xs font-medium flex items-center gap-0.5"
                style={{ color: down ? 'var(--danger)' : 'var(--success)' }}
            >
                {down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                {change}
            </span>
        </div>
    </div>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
    <div className="card card-hover p-6">
        <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
            style={{ background: 'var(--bg-accent)', color: 'var(--accent)' }}
        >
            {icon}
        </div>
        <h3 className="text-subheading mb-2">{title}</h3>
        <p className="text-body" style={{ color: 'var(--text-muted)' }}>{description}</p>
    </div>
);
