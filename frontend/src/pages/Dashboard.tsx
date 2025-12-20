import { TrendingUp, TrendingDown, FileText, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Event {
    id: number;
    title: string;
    impact: 'success' | 'danger' | 'warning';
    time: string;
    region: string;
    source?: string;
}

interface MarketTicker {
    symbol: string;
    price: string;
    change: string;
    is_down: boolean;
}

export const Dashboard = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [tickers, setTickers] = useState<MarketTicker[]>([]);
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState<MarketTicker | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsRes, tickersRes] = await Promise.all([
                    fetch('http://localhost:8000/api/events'),
                    fetch('http://localhost:8000/api/market-data')
                ]);

                if (!eventsRes.ok || !tickersRes.ok) throw new Error('API Error');

                setEvents(await eventsRes.json());
                setTickers(await tickersRes.json());
                setApiError(false);
            } catch {
                setApiError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    // Get main index data from tickers
    const nifty = tickers.find(t => t.symbol === 'NIFTY');
    const sensex = tickers.find(t => t.symbol === 'SENSEX');
    const usdInr = tickers.find(t => t.symbol === 'USD/INR');

    // Search stock
    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setSearchLoading(true);
        setSearchError('');
        setSearchResult(null);

        try {
            const res = await fetch(`http://localhost:8000/api/stock/${searchQuery.toUpperCase()}`);
            if (!res.ok) throw new Error('Stock not found');
            const data = await res.json();
            setSearchResult(data);
        } catch {
            setSearchError(`"${searchQuery}" not found. Try: RELIANCE, TCS, INFY, TATAMOTORS`);
        } finally {
            setSearchLoading(false);
        }
    };

    // Label mapping for events
    const getImpactLabel = (impact: string) => {
        switch (impact) {
            case 'danger': return 'ALERT';
            case 'success': return 'POSITIVE';
            case 'warning': return 'NEWS';
            default: return 'INFO';
        }
    };

    return (
        <div className="flex flex-col gap-6 max-w-[1600px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>Dashboard</h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Live data • Updates every 10s</p>
                </div>
                <div className={`badge ${apiError ? 'badge-danger' : 'badge-success'} px-4 py-2 shadow-sm`}>
                    <div className="live-dot" style={apiError ? { background: 'var(--danger)' } : {}}></div>
                    <span className="font-bold">{apiError ? 'Offline' : 'Live'}</span>
                </div>
            </div>

            {/* Stats Grid - Now with LIVE data */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="NIFTY 50"
                    value={loading ? '—' : nifty?.price || '—'}
                    change={loading ? '' : nifty?.change || ''}
                    trend={nifty?.is_down ? 'down' : 'up'}
                />
                <StatCard
                    label="SENSEX"
                    value={loading ? '—' : sensex?.price || '—'}
                    change={loading ? '' : sensex?.change || ''}
                    trend={sensex?.is_down ? 'down' : 'up'}
                />
                <StatCard
                    label="USD/INR"
                    value={loading ? '—' : usdInr?.price || '—'}
                    change={loading ? '' : usdInr?.change || ''}
                    trend={usdInr?.is_down ? 'down' : 'up'}
                />
                <StatCard
                    label="News Today"
                    value={loading ? '—' : String(events.length)}
                    change="tracked"
                    trend="neutral"
                />
            </div>

            {/* Stock Search */}
            <div className="card p-5 shadow-lg">
                <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Search Stock</h3>
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Enter stock symbol (e.g., RELIANCE, TCS, INFY)"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border font-medium focus:outline-none focus:ring-2"
                            style={{
                                background: 'var(--bg-muted)',
                                borderColor: 'var(--border)',
                                color: 'var(--text-dark)'
                            }}
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        disabled={searchLoading}
                        className="px-6 py-3 rounded-lg font-bold transition-all hover:shadow-lg disabled:opacity-50"
                        style={{ background: 'var(--accent)', color: '#fff' }}
                    >
                        {searchLoading ? 'Searching...' : 'Search'}
                    </button>
                </div>

                {/* Search Result */}
                {searchResult && (
                    <div className="mt-4 p-4 rounded-lg flex items-center justify-between" style={{ background: 'var(--bg-muted)' }}>
                        <div>
                            <span className="font-bold text-lg" style={{ color: 'var(--text-dark)' }}>{searchResult.symbol}</span>
                            <span className="ml-4 text-xl font-bold" style={{ color: 'var(--text-dark)' }}>{searchResult.price}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span
                                className="font-bold px-3 py-1 rounded"
                                style={{
                                    color: searchResult.is_down ? 'var(--danger)' : 'var(--success)',
                                    background: searchResult.is_down ? 'var(--danger-bg)' : 'var(--success-bg)'
                                }}
                            >
                                {searchResult.is_down ? <TrendingDown className="inline w-4 h-4 mr-1" /> : <TrendingUp className="inline w-4 h-4 mr-1" />}
                                {searchResult.change}
                            </span>
                            <button onClick={() => setSearchResult(null)} className="p-1 hover:bg-[var(--border)] rounded">
                                <X className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
                            </button>
                        </div>
                    </div>
                )}
                {searchError && (
                    <p className="mt-3 text-sm font-medium" style={{ color: 'var(--danger)' }}>{searchError}</p>
                )}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Ticker Tape */}
                <div className="lg:col-span-2 card p-5 shadow-lg">
                    <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Market Prices</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {loading ? (
                            <div className="col-span-full py-4 text-sm font-medium opacity-50 text-center">Loading...</div>
                        ) : (
                            tickers.map((ticker) => (
                                <div
                                    key={ticker.symbol}
                                    className="p-3 rounded-lg transition-all hover:shadow-md cursor-pointer"
                                    style={{ background: 'var(--bg-muted)' }}
                                >
                                    <div className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>{ticker.symbol}</div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold" style={{ color: 'var(--text-dark)' }}>{ticker.price}</span>
                                        <span
                                            className="text-sm font-bold flex items-center gap-1"
                                            style={{ color: ticker.is_down ? 'var(--danger)' : 'var(--success)' }}
                                        >
                                            {ticker.is_down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                            {ticker.change}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* News Feed */}
                <div className="card p-5 flex flex-col shadow-lg">
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <FileText className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Live News</h3>
                    </div>
                    <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto">
                        {loading ? (
                            <div className="flex items-center justify-center p-8 text-sm font-medium opacity-50">
                                Loading...
                            </div>
                        ) : events.length > 0 ? (
                            events.map((event) => (
                                <div key={event.id} className="p-3 rounded-lg transition-all hover:shadow-sm cursor-pointer" style={{ background: 'var(--bg-muted)' }}>
                                    <div className="flex justify-between items-center mb-2">
                                        <span
                                            className="text-xs font-bold px-2 py-0.5 rounded"
                                            style={{
                                                background: event.impact === 'danger' ? 'var(--danger-bg)' : event.impact === 'success' ? 'var(--success-bg)' : 'var(--warning-bg)',
                                                color: event.impact === 'danger' ? 'var(--danger)' : event.impact === 'success' ? 'var(--success)' : 'var(--warning)'
                                            }}
                                        >
                                            {getImpactLabel(event.impact)}
                                        </span>
                                        <span className="text-xs font-medium" style={{ color: 'var(--text-light)' }}>{event.time}</span>
                                    </div>
                                    <p className="text-sm font-medium leading-snug" style={{ color: 'var(--text-dark)' }}>{event.title}</p>
                                    {event.source && (
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{event.region} • {event.source}</p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="flex items-center justify-center p-6 text-sm font-medium opacity-50">
                                No news available
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, change, trend }: { label: string; value: string; change: string; trend: 'up' | 'down' | 'neutral' }) => {
    const Icon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : null;
    const trendColor = trend === 'up' ? 'var(--success)' : trend === 'down' ? 'var(--danger)' : 'var(--text-muted)';

    return (
        <div className="card stat-card transition-all duration-200 hover:shadow-lg cursor-pointer">
            <div className="stat-label">{label}</div>
            <div className="stat-value text-2xl">{value}</div>
            {change && (
                <div className="flex items-center gap-1.5 text-sm font-semibold mt-2" style={{ color: trendColor }}>
                    {Icon && <Icon className="w-4 h-4" />}
                    {change}
                </div>
            )}
        </div>
    );
};
