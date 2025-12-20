import { useEffect, useRef } from 'react';
import { createChart, ColorType } from 'lightweight-charts';
import type { IChartApi } from 'lightweight-charts';

interface StockChartProps {
    symbol: string;
    data?: { time: string; open: number; high: number; low: number; close: number }[];
    height?: number;
}

export const StockChart = ({ symbol, data, height = 300 }: StockChartProps) => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);

    // Generate sample data if none provided
    const generateSampleData = () => {
        const data = [];
        let basePrice = 1000 + Math.random() * 2000;
        const today = new Date();

        for (let i = 30; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);

            const volatility = 0.02;
            const change = (Math.random() - 0.5) * 2 * volatility * basePrice;
            basePrice = Math.max(100, basePrice + change);

            const open = basePrice;
            const close = open * (1 + (Math.random() - 0.5) * 0.03);
            const high = Math.max(open, close) * (1 + Math.random() * 0.01);
            const low = Math.min(open, close) * (1 - Math.random() * 0.01);

            data.push({
                time: date.toISOString().split('T')[0],
                open: parseFloat(open.toFixed(2)),
                high: parseFloat(high.toFixed(2)),
                low: parseFloat(low.toFixed(2)),
                close: parseFloat(close.toFixed(2)),
            });
        }
        return data;
    };

    useEffect(() => {
        if (!chartContainerRef.current) return;

        // Check theme
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: 'transparent' },
                textColor: isDark ? '#94a3b8' : '#64748b',
            },
            grid: {
                vertLines: { color: isDark ? '#334155' : '#e2e8f0' },
                horzLines: { color: isDark ? '#334155' : '#e2e8f0' },
            },
            width: chartContainerRef.current.clientWidth,
            height: height,
            rightPriceScale: {
                borderColor: isDark ? '#334155' : '#e2e8f0',
            },
            timeScale: {
                borderColor: isDark ? '#334155' : '#e2e8f0',
                timeVisible: true,
            },
        });

        chartRef.current = chart;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const candlestickSeries = (chart as any).addCandlestickSeries({
            upColor: '#22c55e',
            downColor: '#ef4444',
            borderUpColor: '#22c55e',
            borderDownColor: '#ef4444',
            wickUpColor: '#22c55e',
            wickDownColor: '#ef4444',
        });

        const chartData = data || generateSampleData();
        candlestickSeries.setData(chartData);

        chart.timeScale().fitContent();

        // Handle resize
        const handleResize = () => {
            if (chartContainerRef.current) {
                chart.applyOptions({ width: chartContainerRef.current.clientWidth });
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
        };
    }, [data, height, symbol]);

    return (
        <div className="card p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>{symbol} Chart</h3>
                <span className="text-xs font-medium px-2 py-1 rounded" style={{ background: 'var(--bg-muted)', color: 'var(--text-muted)' }}>
                    30 Days
                </span>
            </div>
            <div ref={chartContainerRef} style={{ width: '100%', height: height }} />
        </div>
    );
};
