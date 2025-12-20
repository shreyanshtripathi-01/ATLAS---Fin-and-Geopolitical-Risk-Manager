import { TrendingUp, TrendingDown, BarChart3, DollarSign, Search, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MarketTicker {
    symbol: string;
    price: string;
    change: string;
    is_down: boolean;
}

export const Markets = () => {
    const [tickers, setTickers] = useState<MarketTicker[]>([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState<MarketTicker | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');

    const fetchData = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/market-data');
            if (res.ok) {
                const data = await res.json();
                setTickers(data);
                setLastUpdate(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
            }
        } catch {
            // Keep existing data
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 15000);
        return () => clearInterval(interval);
    }, []);

    // Separate indices from stocks
    const indices = tickers.filter(t => ['NIFTY', 'SENSEX'].includes(t.symbol));
    const stocks = tickers.filter(t => !['NIFTY', 'SENSEX', 'USD/INR'].includes(t.symbol));
    const usdInr = tickers.find(t => t.symbol === 'USD/INR');

    // Static commodities and forex (can be made live later)
    const commodities = [
        { name: 'Gold', price: '₹78,450/10g', change: '+0.4%', down: false },
        { name: 'Silver', price: '₹92,100/kg', change: '-0.2%', down: true },
        { name: 'Crude Oil', price: '$72.45/bbl', change: '+1.8%', down: false },
    ];

    const currencies = [
        { pair: 'USD/INR', rate: usdInr?.price || '₹84.92', change: usdInr?.change || '+0.05%', down: usdInr?.is_down || false },
        { pair: 'EUR/INR', rate: '₹89.45', change: '-0.12%', down: true },
        { pair: 'GBP/INR', rate: '₹107.23', change: '+0.08%', down: false },
    ];

    // Search stock
    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setSearchLoading(true);
        setSearchError('');
        setSearchResult(null);

        try {
            const res = await fetch(`http://localhost:8000/api/stock/${searchQuery.toUpperCase()}`);
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setSearchResult(data);
        } catch {
            setSearchError(`"${searchQuery}" not found. Try symbols like: RELIANCE, TATAMOTORS, WIPRO, BAJFINANCE`);
        } finally {
            setSearchLoading(false);
        }
    };

    // Check if markets are open (9:15 AM - 3:30 PM IST, Mon-Fri)
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    const isMarketOpen = day >= 1 && day <= 5 && hour >= 9 && hour < 16;

    return (
        <div className="flex flex-col gap-6 max-w-[1600px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>
                        Markets
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        Live stock prices • Auto-updates every 15 seconds
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Updated: {lastUpdate || '—'}</span>
                    <button
                        onClick={fetchData}
                        className="p-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        <RefreshCw size={18} />
                    </button>
                    <div className={`badge ${isMarketOpen ? 'badge-success' : 'badge-warning'} px-4 py-2 shadow-sm`}>
                        <div className="live-dot" style={!isMarketOpen ? { background: 'var(--warning)' } : {}}></div>
                        <span className="font-bold">{isMarketOpen ? 'Markets Open' : 'Markets Closed'}</span>
                    </div>
                </div>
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
                            placeholder="Enter NSE stock symbol (e.g., TATAMOTORS, WIPRO, BAJFINANCE)"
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
                        <span
                            className="font-bold px-3 py-1 rounded flex items-center gap-1"
                            style={{
                                color: searchResult.is_down ? 'var(--danger)' : 'var(--success)',
                                background: searchResult.is_down ? 'var(--danger-bg)' : 'var(--success-bg)'
                            }}
                        >
                            {searchResult.is_down ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                            {searchResult.change}
                        </span>
                    </div>
                )}
                {searchError && (
                    <p className="mt-3 text-sm font-medium" style={{ color: 'var(--danger)' }}>{searchError}</p>
                )}
            </div>

            {/* Indices */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {loading ? (
                    Array(4).fill(0).map((_, i) => (
                        <div key={i} className="card p-5 animate-pulse">
                            <div className="h-4 w-20 rounded mb-3" style={{ background: 'var(--border)' }}></div>
                            <div className="h-8 w-32 rounded mb-2" style={{ background: 'var(--border)' }}></div>
                            <div className="h-4 w-16 rounded" style={{ background: 'var(--border)' }}></div>
                        </div>
                    ))
                ) : (
                    <>
                        {indices.map((index) => (
                            <div key={index.symbol} className="card p-5 hover:shadow-lg transition-all duration-200">
                                <div className="text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>{index.symbol}</div>
                                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-dark)' }}>{index.price}</div>
                                <span className="flex items-center gap-1 font-semibold" style={{ color: index.is_down ? 'var(--danger)' : 'var(--success)' }}>
                                    {index.is_down ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                    {index.change}
                                </span>
                            </div>
                        ))}
                        {usdInr && (
                            <div className="card p-5 hover:shadow-lg transition-all duration-200">
                                <div className="text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>USD/INR</div>
                                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-dark)' }}>{usdInr.price}</div>
                                <span className="flex items-center gap-1 font-semibold" style={{ color: usdInr.is_down ? 'var(--danger)' : 'var(--success)' }}>
                                    {usdInr.is_down ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                    {usdInr.change}
                                </span>
                            </div>
                        )}
                        <div className="card p-5 hover:shadow-lg transition-all duration-200">
                            <div className="text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Stocks Tracked</div>
                            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-dark)' }}>{stocks.length}</div>
                            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Live prices</span>
                        </div>
                    </>
                )}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Stocks Table */}
                <div className="lg:col-span-2 card p-5 shadow-lg">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                        <BarChart3 className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Live Stock Prices</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {loading ? (
                            Array(6).fill(0).map((_, i) => (
                                <div key={i} className="p-3 rounded-lg animate-pulse" style={{ background: 'var(--bg-muted)' }}>
                                    <div className="h-4 w-16 rounded mb-2" style={{ background: 'var(--border)' }}></div>
                                    <div className="h-5 w-20 rounded" style={{ background: 'var(--border)' }}></div>
                                </div>
                            ))
                        ) : (
                            stocks.map((stock) => (
                                <div
                                    key={stock.symbol}
                                    className="p-3 rounded-lg transition-all hover:shadow-md cursor-pointer"
                                    style={{ background: 'var(--bg-muted)' }}
                                >
                                    <div className="text-xs font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>{stock.symbol}</div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold" style={{ color: 'var(--text-dark)' }}>{stock.price}</span>
                                        <span
                                            className="text-sm font-bold flex items-center gap-1"
                                            style={{ color: stock.is_down ? 'var(--danger)' : 'var(--success)' }}
                                        >
                                            {stock.is_down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                            {stock.change}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Sidebar - Commodities & Currencies */}
                <div className="flex flex-col gap-5">
                    {/* Commodities */}
                    <div className="card p-5 shadow-lg">
                        <div className="flex items-center gap-2 mb-4 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                            <DollarSign className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                            <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Commodities</h3>
                        </div>
                        <div className="flex flex-col gap-3">
                            {commodities.map((item) => (
                                <div key={item.name} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                                    <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{item.name}</span>
                                    <div className="text-right">
                                        <div className="font-mono text-sm" style={{ color: 'var(--text-body)' }}>{item.price}</div>
                                        <div className="text-xs font-semibold flex items-center justify-end gap-1" style={{ color: item.down ? 'var(--danger)' : 'var(--success)' }}>
                                            {item.down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                            {item.change}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Currencies */}
                    <div className="card p-5 shadow-lg">
                        <div className="flex items-center gap-2 mb-4 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                            <span className="text-lg">💱</span>
                            <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>Forex</h3>
                        </div>
                        <div className="flex flex-col gap-3">
                            {currencies.map((item) => (
                                <div key={item.pair} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                                    <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{item.pair}</span>
                                    <div className="text-right">
                                        <div className="font-mono text-sm" style={{ color: 'var(--text-body)' }}>{item.rate}</div>
                                        <div className="text-xs font-semibold flex items-center justify-end gap-1" style={{ color: item.down ? 'var(--danger)' : 'var(--success)' }}>
                                            {item.down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                            {item.change}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
