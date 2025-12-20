import { useState } from 'react';
import { Play, RefreshCw, TrendingUp, TrendingDown, AlertTriangle, Info, History, Sparkles, Download } from 'lucide-react';

interface SimulationResult {
    niftyImpact: number;
    sensexImpact: number;
    vixChange: number;
    usdInrImpact: number;
    sectorImpacts: { name: string; impact: number }[];
    timeline: string;
    historicalRef: string;
}

interface Scenario {
    id: string;
    name: string;
    description: string;
    icon: string;
    baseImpact: {
        nifty: number;
        sensex: number;
        vix: number;
        usdInr: number;
    };
    sectorWeights: Record<string, number>;
    historicalRef: string;
}

const SCENARIOS: Scenario[] = [
    {
        id: 'oil_spike',
        name: 'Oil Price Spike (+40%)',
        description: 'Sudden increase in crude oil prices due to supply disruptions',
        icon: '🛢️',
        baseImpact: { nifty: -2.5, sensex: -2.3, vix: 35, usdInr: 1.5 },
        sectorWeights: { Energy: 1.5, Airlines: -3.0, Auto: -1.8, IT: -0.8, Pharma: 0.5, FMCG: -1.2, Banking: -1.5 },
        historicalRef: 'Similar to Feb 2022 Russia-Ukraine conflict impact'
    },
    {
        id: 'us_rate_hike',
        name: 'US Fed Rate Hike (+75bps)',
        description: 'Aggressive monetary tightening by Federal Reserve',
        icon: '🏦',
        baseImpact: { nifty: -1.8, sensex: -1.6, vix: 25, usdInr: 0.8 },
        sectorWeights: { Banking: -2.2, IT: -1.5, Realty: -2.8, Auto: -1.2, FMCG: -0.5, Pharma: -0.3, Metals: -1.8 },
        historicalRef: 'Reference: Sep 2022 Fed 75bps hike'
    },
    {
        id: 'china_taiwan',
        name: 'China-Taiwan Tensions',
        description: 'Military escalation in Taiwan Strait affecting global supply chains',
        icon: '⚔️',
        baseImpact: { nifty: -4.5, sensex: -4.2, vix: 55, usdInr: 2.5 },
        sectorWeights: { IT: -5.5, Auto: -4.2, Electronics: -6.0, Pharma: -1.5, FMCG: -1.8, Banking: -3.5, Defense: 4.0 },
        historicalRef: 'Worst case based on Aug 2022 Pelosi visit reaction'
    },
    {
        id: 'india_pak',
        name: 'India-Pakistan Conflict',
        description: 'Border tensions escalating to military engagement',
        icon: '🇮🇳',
        baseImpact: { nifty: -6.0, sensex: -5.8, vix: 70, usdInr: 3.5 },
        sectorWeights: { Banking: -5.5, Auto: -4.8, Realty: -6.5, IT: -3.5, FMCG: -3.0, Pharma: -2.0, Defense: 8.0 },
        historicalRef: 'Based on Feb 2019 Pulwama-Balakot market reaction'
    },
    {
        id: 'rupee_fall',
        name: 'Rupee Crash (-5%)',
        description: 'Sharp rupee depreciation due to capital outflows',
        icon: '💱',
        baseImpact: { nifty: -2.0, sensex: -1.8, vix: 28, usdInr: 5.0 },
        sectorWeights: { IT: 3.5, Pharma: 2.8, Auto: -2.5, Oil_Gas: -3.0, Banking: -1.8, FMCG: -1.5, Metals: -2.0 },
        historicalRef: 'Similar to Oct 2018 FII outflow period'
    },
    {
        id: 'global_recession',
        name: 'Global Recession',
        description: 'Synchronized economic slowdown across major economies',
        icon: '📉',
        baseImpact: { nifty: -8.0, sensex: -7.5, vix: 65, usdInr: 4.0 },
        sectorWeights: { IT: -6.5, Auto: -7.0, Metals: -8.5, Banking: -5.5, Realty: -9.0, FMCG: -2.5, Pharma: -1.5 },
        historicalRef: 'Reference: 2008 Global Financial Crisis'
    },
    {
        id: 'fii_outflow',
        name: 'FII Mass Selling (₹50K Cr)',
        description: 'Large foreign institutional investor pullout',
        icon: '📊',
        baseImpact: { nifty: -3.5, sensex: -3.2, vix: 40, usdInr: 2.0 },
        sectorWeights: { Banking: -4.5, IT: -3.8, Auto: -3.2, FMCG: -2.5, Pharma: -2.0, Metals: -3.5, Realty: -4.0 },
        historicalRef: 'Similar to Oct 2021 - Jan 2022 FII exodus'
    },
    {
        id: 'election_surprise',
        name: 'Election Surprise Result',
        description: 'Unexpected election outcome causing policy uncertainty',
        icon: '🗳️',
        baseImpact: { nifty: -5.0, sensex: -4.8, vix: 50, usdInr: 2.8 },
        sectorWeights: { Banking: -4.0, Infra: -6.0, PSU: -7.5, IT: -2.5, FMCG: -2.0, Pharma: -1.5, Defense: -5.0 },
        historicalRef: 'Reference: May 2004 surprise UPA victory'
    },
];

export const Simulator = () => {
    const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
    const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('moderate');
    const [duration, setDuration] = useState<'short' | 'medium' | 'prolonged'>('medium');
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<SimulationResult | null>(null);
    const [aiAnalysis, setAiAnalysis] = useState<string>('');
    const [aiLoading, setAiLoading] = useState(false);

    const severityMultiplier = { mild: 0.5, moderate: 1.0, severe: 1.8 };
    const durationLabels = { short: '1-2 weeks', medium: '1-3 months', prolonged: '6+ months' };

    const runSimulation = () => {
        if (!selectedScenario) return;

        setIsRunning(true);
        setTimeout(() => {
            const mult = severityMultiplier[severity];
            const base = selectedScenario.baseImpact;

            setResult({
                niftyImpact: parseFloat((base.nifty * mult).toFixed(1)),
                sensexImpact: parseFloat((base.sensex * mult).toFixed(1)),
                vixChange: Math.round(base.vix * mult),
                usdInrImpact: parseFloat((base.usdInr * mult).toFixed(1)),
                sectorImpacts: Object.entries(selectedScenario.sectorWeights).map(([name, impact]) => ({
                    name,
                    impact: parseFloat((impact * mult).toFixed(1))
                })).sort((a, b) => a.impact - b.impact),
                timeline: durationLabels[duration],
                historicalRef: selectedScenario.historicalRef
            });
            setIsRunning(false);

            // Fetch AI analysis
            setAiLoading(true);
            fetch('http://localhost:8000/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    scenario: selectedScenario.name + ' - ' + selectedScenario.description,
                    severity: severity,
                    context: `Duration: ${durationLabels[duration]}. Historical reference: ${selectedScenario.historicalRef}`
                })
            })
                .then(res => res.json())
                .then(data => setAiAnalysis(data.analysis || ''))
                .catch(() => setAiAnalysis('Unable to generate AI analysis.'))
                .finally(() => setAiLoading(false));
        }, 1200);
    };

    const resetSimulation = () => {
        setSelectedScenario(null);
        setSeverity('moderate');
        setDuration('medium');
        setResult(null);
        setAiAnalysis('');
    };

    const exportToPDF = () => {
        if (!result || !selectedScenario) return;

        const content = `
<!DOCTYPE html>
<html>
<head>
    <title>ATLAS Simulation Report - ${selectedScenario.name}</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
        h1 { color: #1e3a5f; border-bottom: 2px solid #0d9488; padding-bottom: 10px; }
        h2 { color: #0d9488; margin-top: 30px; }
        .meta { color: #666; margin-bottom: 20px; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0; }
        .card { background: #f8f9fa; padding: 15px; border-radius: 8px; }
        .card-title { font-size: 12px; color: #666; }
        .card-value { font-size: 24px; font-weight: bold; }
        .negative { color: #ef4444; }
        .positive { color: #22c55e; }
        .warning { color: #eab308; }
        .sector { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
        .analysis { background: #f0f9ff; padding: 20px; border-radius: 8px; margin-top: 20px; line-height: 1.6; }
        @media print { body { padding: 20px; } }
    </style>
</head>
<body>
    <h1>📊 ATLAS Simulation Report</h1>
    <div class="meta">
        <strong>Scenario:</strong> ${selectedScenario.icon} ${selectedScenario.name}<br>
        <strong>Severity:</strong> ${severity.toUpperCase()}<br>
        <strong>Duration:</strong> ${result.timeline}<br>
        <strong>Generated:</strong> ${new Date().toLocaleString('en-IN')}
    </div>
    
    <h2>Market Impact</h2>
    <div class="grid">
        <div class="card">
            <div class="card-title">NIFTY 50</div>
            <div class="card-value negative">${result.niftyImpact}%</div>
        </div>
        <div class="card">
            <div class="card-title">SENSEX</div>
            <div class="card-value negative">${result.sensexImpact}%</div>
        </div>
        <div class="card">
            <div class="card-title">India VIX</div>
            <div class="card-value warning">+${result.vixChange}%</div>
        </div>
        <div class="card">
            <div class="card-title">USD/INR</div>
            <div class="card-value warning">+${result.usdInrImpact}%</div>
        </div>
    </div>
    
    <h2>Sector Impact</h2>
    ${result.sectorImpacts.map(s => `
        <div class="sector">
            <span>${s.name}</span>
            <span class="${s.impact < 0 ? 'negative' : 'positive'}">${s.impact > 0 ? '+' : ''}${s.impact}%</span>
        </div>
    `).join('')}
    
    <h2>Historical Reference</h2>
    <p>${result.historicalRef}</p>
    
    ${aiAnalysis ? `
    <h2>AI Analysis</h2>
    <div class="analysis">${aiAnalysis.replace(/\n/g, '<br>')}</div>
    ` : ''}
    
    <p style="margin-top: 40px; color: #999; font-size: 12px;">Generated by ATLAS - Financial & Geopolitical Risk Manager</p>
</body>
</html>
        `;

        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(content);
            printWindow.document.close();
            setTimeout(() => printWindow.print(), 500);
        }
    };

    return (
        <div className="flex flex-col gap-6 max-w-[1600px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>
                        Policy Simulator
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        Model geopolitical scenarios and their market impact
                    </p>
                </div>
                {result && (
                    <div className="flex gap-2">
                        <button
                            onClick={exportToPDF}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors"
                            style={{ background: 'var(--accent)', color: '#fff' }}
                        >
                            <Download size={16} />
                            Export PDF
                        </button>
                        <button
                            onClick={resetSimulation}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors"
                            style={{ background: 'var(--bg-muted)', color: 'var(--text-body)' }}
                        >
                            <RefreshCw size={16} />
                            New Simulation
                        </button>
                    </div>
                )}
            </div>

            {/* Scenario Selection */}
            {!result && (
                <div className="card p-6 shadow-lg">
                    <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Select Scenario</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {SCENARIOS.map((scenario) => (
                            <button
                                key={scenario.id}
                                onClick={() => setSelectedScenario(scenario)}
                                className={`p-4 rounded-xl text-left transition-all hover:shadow-lg ${selectedScenario?.id === scenario.id ? 'ring-2 ring-[var(--accent)]' : ''}`}
                                style={{
                                    background: selectedScenario?.id === scenario.id ? 'var(--bg-accent)' : 'var(--bg-muted)'
                                }}
                            >
                                <span className="text-2xl mb-2 block">{scenario.icon}</span>
                                <h4 className="font-bold text-sm mb-1" style={{ color: 'var(--text-dark)' }}>{scenario.name}</h4>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{scenario.description}</p>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Configuration */}
            {selectedScenario && !result && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="card p-6 shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-3xl">{selectedScenario.icon}</span>
                            <div>
                                <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>{selectedScenario.name}</h3>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{selectedScenario.description}</p>
                            </div>
                        </div>

                        {/* Severity */}
                        <div className="mb-5">
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>
                                Severity Level
                            </label>
                            <div className="flex gap-3">
                                {(['mild', 'moderate', 'severe'] as const).map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setSeverity(s)}
                                        className={`flex-1 py-3 rounded-xl font-bold text-sm uppercase transition-all ${severity === s ? 'shadow-md' : ''}`}
                                        style={{
                                            background: severity === s
                                                ? s === 'severe' ? '#ef4444' : s === 'moderate' ? '#eab308' : '#22c55e'
                                                : 'var(--bg-muted)',
                                            color: severity === s ? '#fff' : 'var(--text-body)'
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Duration */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>
                                Expected Duration
                            </label>
                            <div className="flex gap-3">
                                {(['short', 'medium', 'prolonged'] as const).map((d) => (
                                    <button
                                        key={d}
                                        onClick={() => setDuration(d)}
                                        className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${duration === d ? 'shadow-md' : ''}`}
                                        style={{
                                            background: duration === d ? 'var(--accent)' : 'var(--bg-muted)',
                                            color: duration === d ? '#fff' : 'var(--text-body)'
                                        }}
                                    >
                                        {durationLabels[d]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Run */}
                        <button
                            onClick={runSimulation}
                            disabled={isRunning}
                            className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-xl disabled:opacity-50"
                            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }}
                        >
                            {isRunning ? (
                                <><RefreshCw className="w-5 h-5 animate-spin" /> Calculating...</>
                            ) : (
                                <><Play className="w-5 h-5" /> Run Simulation</>
                            )}
                        </button>
                    </div>

                    {/* Historical Reference */}
                    <div className="card p-6 shadow-lg flex flex-col justify-center">
                        <div className="flex items-start gap-3 mb-4">
                            <History className="w-5 h-5 mt-0.5" style={{ color: 'var(--accent)' }} />
                            <div>
                                <h4 className="font-bold mb-1" style={{ color: 'var(--text-dark)' }}>Historical Reference</h4>
                                <p className="text-sm" style={{ color: 'var(--text-body)' }}>{selectedScenario.historicalRef}</p>
                            </div>
                        </div>
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-muted)' }}>
                            <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 mt-0.5" style={{ color: 'var(--warning)' }} />
                                <p className="text-sm" style={{ color: 'var(--text-body)' }}>
                                    Projections are based on historical patterns and may vary based on actual market conditions, policy responses, and global factors.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Results */}
            {result && (
                <div className="space-y-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="card p-5 shadow-lg" style={{ borderTop: '4px solid #ef4444' }}>
                            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>NIFTY 50</div>
                            <div className="text-2xl font-bold flex items-center gap-2" style={{ color: '#ef4444' }}>
                                <TrendingDown className="w-5 h-5" />
                                {result.niftyImpact}%
                            </div>
                        </div>
                        <div className="card p-5 shadow-lg" style={{ borderTop: '4px solid #ef4444' }}>
                            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>SENSEX</div>
                            <div className="text-2xl font-bold flex items-center gap-2" style={{ color: '#ef4444' }}>
                                <TrendingDown className="w-5 h-5" />
                                {result.sensexImpact}%
                            </div>
                        </div>
                        <div className="card p-5 shadow-lg" style={{ borderTop: '4px solid #eab308' }}>
                            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>India VIX</div>
                            <div className="text-2xl font-bold flex items-center gap-2" style={{ color: '#eab308' }}>
                                <AlertTriangle className="w-5 h-5" />
                                +{result.vixChange}%
                            </div>
                        </div>
                        <div className="card p-5 shadow-lg" style={{ borderTop: '4px solid #f97316' }}>
                            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>USD/INR</div>
                            <div className="text-2xl font-bold flex items-center gap-2" style={{ color: '#f97316' }}>
                                <TrendingUp className="w-5 h-5" />
                                +{result.usdInrImpact}%
                            </div>
                        </div>
                    </div>

                    {/* Sector Impact */}
                    <div className="card p-6 shadow-lg">
                        <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Sector Impact Analysis</h3>
                        <div className="space-y-3">
                            {result.sectorImpacts.map((sector) => (
                                <div key={sector.name} className="flex items-center gap-4">
                                    <span className="w-24 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{sector.name}</span>
                                    <div className="flex-1 h-8 rounded-lg overflow-hidden relative" style={{ background: 'var(--bg-muted)' }}>
                                        <div
                                            className="absolute top-0 h-full rounded-lg transition-all duration-500"
                                            style={{
                                                width: `${Math.min(Math.abs(sector.impact) * 8, 100)}%`,
                                                background: sector.impact < 0 ? '#ef4444' : '#22c55e',
                                                left: sector.impact < 0 ? 'auto' : '50%',
                                                right: sector.impact < 0 ? '50%' : 'auto'
                                            }}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-sm font-bold" style={{ color: 'var(--text-dark)' }}>
                                                {sector.impact > 0 ? '+' : ''}{sector.impact}%
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Timeline & Notes */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="card p-5 shadow-lg">
                            <h4 className="font-bold mb-2" style={{ color: 'var(--text-dark)' }}>Estimated Recovery Timeline</h4>
                            <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{result.timeline}</p>
                        </div>
                        <div className="card p-5 shadow-lg">
                            <h4 className="font-bold mb-2" style={{ color: 'var(--text-dark)' }}>Based On</h4>
                            <p className="text-sm" style={{ color: 'var(--text-body)' }}>{result.historicalRef}</p>
                        </div>
                    </div>

                    {/* AI Analysis */}
                    <div className="card p-6 shadow-lg">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                            <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>AI Analysis</h3>
                            {aiLoading && <RefreshCw className="w-4 h-4 animate-spin" style={{ color: 'var(--text-muted)' }} />}
                        </div>
                        {aiLoading ? (
                            <div className="flex items-center gap-3 p-6 rounded-xl" style={{ background: 'var(--bg-muted)' }}>
                                <RefreshCw className="w-5 h-5 animate-spin" style={{ color: 'var(--accent)' }} />
                                <span style={{ color: 'var(--text-muted)' }}>Generating detailed analysis...</span>
                            </div>
                        ) : aiAnalysis ? (
                            <div
                                className="prose max-w-none text-sm leading-relaxed p-5 rounded-xl"
                                style={{ background: 'var(--bg-muted)', color: 'var(--text-body)' }}
                                dangerouslySetInnerHTML={{
                                    __html: aiAnalysis
                                        .replace(/\*\*(.+?)\*\*/g, '<strong style="color: var(--text-dark)">$1</strong>')
                                        .replace(/\*(.+?)\*/g, '<em>$1</em>')
                                        .replace(/^### (.+)$/gm, '<h4 style="color: var(--text-dark); font-weight: 700; font-size: 14px; margin-top: 16px; margin-bottom: 8px;">$1</h4>')
                                        .replace(/^## (.+)$/gm, '<h3 style="color: var(--text-dark); font-weight: 700; font-size: 16px; margin-top: 20px; margin-bottom: 10px;">$1</h3>')
                                        .replace(/^# (.+)$/gm, '<h2 style="color: var(--text-dark); font-weight: 700; font-size: 18px; margin-top: 24px; margin-bottom: 12px;">$1</h2>')
                                        .replace(/\n/g, '<br/>')
                                }}
                            />
                        ) : (
                            <div className="p-5 rounded-xl text-center" style={{ background: 'var(--bg-muted)' }}>
                                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                    Set OPENROUTER_API_KEY environment variable to enable AI analysis
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
