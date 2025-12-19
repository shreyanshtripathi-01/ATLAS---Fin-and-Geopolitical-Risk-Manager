import { TrendingUp, TrendingDown, Newspaper, Globe2 } from 'lucide-react';

export const Dashboard = () => {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-heading">India Market Overview</h1>
                    <p className="text-small">Live data • Last updated just now</p>
                </div>
                <div className="badge badge-success">
                    <div className="live-dot"></div>
                    <span>System Online</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="India VIX" value="13.8" change="+1.5%" trend="up" />
                <StatCard label="NIFTY 50" value="24,548" change="-78 pts" trend="down" />
                <StatCard label="SENSEX" value="80,845" change="-0.28%" trend="down" />
                <StatCard label="Alerts" value="2" change="Active" trend="neutral" />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Map Placeholder */}
                <div className="lg:col-span-2 card p-8 min-h-[380px] flex flex-col items-center justify-center text-center">
                    <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                        style={{ background: 'var(--bg-accent)' }}
                    >
                        <Globe2 className="w-10 h-10" style={{ color: 'var(--accent)' }} />
                    </div>
                    <h3 className="text-subheading mb-2">Interactive Global Map</h3>
                    <p className="text-small">Risk visualization coming soon</p>
                </div>

                {/* Feed */}
                <div className="card p-5">
                    <div className="flex items-center gap-2 mb-4">
                        <Newspaper className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-subheading">Latest Events</h3>
                    </div>
                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                        <FeedItem impact="danger" title="RBI keeps Repo Rate at 6.5%" time="10m" />
                        <FeedItem impact="warning" title="India-China border talks progress" time="45m" />
                        <FeedItem impact="success" title="Reliance announces solar plant" time="1h" />
                        <FeedItem impact="danger" title="HDFC dips on SEBI norms" time="2h" />
                    </div>
                </div>
            </div>

            {/* Ticker */}
            <div className="card ticker-wrap">
                <TickerItem symbol="RELIANCE" price="₹2,980" change="-0.85%" down />
                <TickerItem symbol="TCS" price="₹4,120" change="+1.20%" />
                <TickerItem symbol="HDFCBANK" price="₹1,650" change="-0.30%" down />
                <TickerItem symbol="INFY" price="₹1,540" change="-0.02%" down />
                <TickerItem symbol="ICICIBANK" price="₹1,280" change="+0.65%" />
                <TickerItem symbol="GOLD" price="₹72,340" change="+0.45%" />
                <TickerItem symbol="USD/INR" price="₹84.92" change="+0.05%" />
            </div>
        </div>
    );
};

const StatCard = ({ label, value, change, trend }: { label: string; value: string; change: string; trend: 'up' | 'down' | 'neutral' }) => {
    const Icon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : null;
    const trendClass = trend === 'up' ? 'stat-up' : trend === 'down' ? 'stat-down' : 'stat-neutral';

    return (
        <div className="card stat-card">
            <div className="stat-label">{label}</div>
            <div className="stat-value">{value}</div>
            <div className={`stat-change flex items-center gap-1 ${trendClass}`}>
                {Icon && <Icon className="w-4 h-4" />}
                {change}
            </div>
        </div>
    );
};

const FeedItem = ({ impact, title, time }: { impact: 'success' | 'danger' | 'warning'; title: string; time: string }) => (
    <div className="feed-item">
        <div className="flex items-center justify-between mb-1.5">
            <span className={`badge badge-${impact}`} style={{ padding: '0.25rem 0.5rem', fontSize: '0.625rem' }}>
                {impact}
            </span>
            <span className="text-small">{time}</span>
        </div>
        <p className="text-body font-medium" style={{ color: 'var(--text-dark)' }}>{title}</p>
    </div>
);

const TickerItem = ({ symbol, price, change, down }: { symbol: string; price: string; change: string; down?: boolean }) => (
    <div className="ticker-item">
        <span className="ticker-symbol">{symbol}</span>
        <span className="ticker-price">{price}</span>
        <span
            className="text-xs font-semibold"
            style={{ color: down ? 'var(--danger)' : 'var(--success)' }}
        >
            {change}
        </span>
    </div>
);
