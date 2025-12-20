import { useState, useEffect } from 'react';
import { Star, Search, TrendingUp, TrendingDown, Plus, Trash2, RefreshCw } from 'lucide-react';

interface Stock {
    symbol: string;
    price: string;
    change: string;
    is_down: boolean;
}

export const Portfolio = () => {
    const [watchlist, setWatchlist] = useState<Stock[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState<Stock | null>(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    // Load watchlist from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('atlas_watchlist');
        if (saved) {
            const symbols = JSON.parse(saved);
            refreshWatchlist(symbols);
        }
    }, []);

    // Refresh watchlist prices
    const refreshWatchlist = async (symbols?: string[]) => {
        const toRefresh = symbols || watchlist.map(s => s.symbol);
        if (toRefresh.length === 0) return;

        setRefreshing(true);
        const updated: Stock[] = [];

        for (const symbol of toRefresh) {
            try {
                const res = await fetch(`http://localhost:8000/api/stock/${symbol}`);
                const data = await res.json();
                if (!data.error) {
                    updated.push(data);
                }
            } catch {
                // Skip failed fetches
            }
        }

        setWatchlist(updated);
        setRefreshing(false);
    };

    // Search for stock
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
            setSearchError(`"${searchQuery}" not found. Try: RELIANCE, TATAMOTORS, WIPRO`);
        } finally {
            setSearchLoading(false);
        }
    };

    // Add to watchlist
    const addToWatchlist = (stock: Stock) => {
        if (watchlist.find(s => s.symbol === stock.symbol)) return;

        const newList = [...watchlist, stock];
        setWatchlist(newList);
        localStorage.setItem('atlas_watchlist', JSON.stringify(newList.map(s => s.symbol)));
        setSearchResult(null);
        setSearchQuery('');
    };

    // Remove from watchlist
    const removeFromWatchlist = (symbol: string) => {
        const newList = watchlist.filter(s => s.symbol !== symbol);
        setWatchlist(newList);
        localStorage.setItem('atlas_watchlist', JSON.stringify(newList.map(s => s.symbol)));
    };

    // Calculate totals
    const gainers = watchlist.filter(s => !s.is_down).length;
    const losers = watchlist.filter(s => s.is_down).length;

    return (
        <div className="flex flex-col gap-6 max-w-[1600px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>
                        Portfolio
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        Track your favorite stocks
                    </p>
                </div>
                <button
                    onClick={() => refreshWatchlist()}
                    disabled={refreshing || watchlist.length === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
                    style={{ background: 'var(--bg-muted)', color: 'var(--text-body)' }}
                >
                    <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
                    Refresh Prices
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="card p-5 shadow-lg text-center">
                    <div className="text-3xl font-bold" style={{ color: 'var(--text-dark)' }}>{watchlist.length}</div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Stocks Tracked</div>
                </div>
                <div className="card p-5 shadow-lg text-center" style={{ borderTop: '3px solid #22c55e' }}>
                    <div className="text-3xl font-bold" style={{ color: '#22c55e' }}>{gainers}</div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Gainers</div>
                </div>
                <div className="card p-5 shadow-lg text-center" style={{ borderTop: '3px solid #ef4444' }}>
                    <div className="text-3xl font-bold" style={{ color: '#ef4444' }}>{losers}</div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Losers</div>
                </div>
            </div>

            {/* Search */}
            <div className="card p-5 shadow-lg">
                <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Add Stock</h3>
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Enter NSE stock symbol (e.g., RELIANCE, TCS, INFY)"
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
                        <div className="flex items-center gap-4">
                            <span className="font-bold text-lg" style={{ color: 'var(--text-dark)' }}>{searchResult.symbol}</span>
                            <span className="text-xl font-bold" style={{ color: 'var(--text-dark)' }}>{searchResult.price}</span>
                            <span
                                className="font-bold flex items-center gap-1"
                                style={{ color: searchResult.is_down ? '#ef4444' : '#22c55e' }}
                            >
                                {searchResult.is_down ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                {searchResult.change}
                            </span>
                        </div>
                        <button
                            onClick={() => addToWatchlist(searchResult)}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all"
                            style={{ background: '#22c55e', color: '#fff' }}
                        >
                            <Plus size={16} />
                            Add to Watchlist
                        </button>
                    </div>
                )}
                {searchError && (
                    <p className="mt-3 text-sm font-medium" style={{ color: '#ef4444' }}>{searchError}</p>
                )}
            </div>

            {/* Watchlist */}
            <div className="card p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-5 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
                    <Star className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                    <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>My Watchlist</h3>
                </div>

                {watchlist.length === 0 ? (
                    <div className="text-center py-12">
                        <Star className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--border)' }} />
                        <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                            No stocks in your watchlist. Search and add stocks above.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {watchlist.map((stock) => (
                            <div
                                key={stock.symbol}
                                className="p-4 rounded-xl transition-all hover:shadow-md group"
                                style={{ background: 'var(--bg-muted)' }}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-bold" style={{ color: 'var(--text-dark)' }}>{stock.symbol}</span>
                                    <button
                                        onClick={() => removeFromWatchlist(stock.symbol)}
                                        className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all hover:bg-[var(--danger-bg)]"
                                        style={{ color: '#ef4444' }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>{stock.price}</span>
                                    <span
                                        className="font-bold flex items-center gap-1 px-2 py-1 rounded"
                                        style={{
                                            color: stock.is_down ? '#ef4444' : '#22c55e',
                                            background: stock.is_down ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)'
                                        }}
                                    >
                                        {stock.is_down ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                        {stock.change}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
