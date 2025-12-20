import { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Country data with coordinates
const COUNTRY_DATA = [
    // RED - War/Conflict/Sanctions
    { name: "Russia", lat: 55.75, lng: 37.62, status: "war", details: "Ongoing conflict in Ukraine, heavy sanctions", gdp: "-2.1%", emoji: "🇷🇺" },
    { name: "Ukraine", lat: 50.45, lng: 30.52, status: "war", details: "Active war zone, receiving international aid", gdp: "-29%", emoji: "🇺🇦" },
    { name: "Syria", lat: 33.51, lng: 36.28, status: "conflict", details: "Civil war aftermath, reconstruction", gdp: "N/A", emoji: "🇸🇾" },
    { name: "Iran", lat: 35.69, lng: 51.39, status: "sanctions", details: "Under US sanctions, nuclear tensions", gdp: "+3.8%", emoji: "🇮🇷" },
    { name: "North Korea", lat: 39.03, lng: 125.75, status: "sanctions", details: "Heavy international sanctions", gdp: "N/A", emoji: "🇰🇵" },
    { name: "Venezuela", lat: 10.48, lng: -66.90, status: "sanctions", details: "Economic crisis, US sanctions", gdp: "-3%", emoji: "🇻🇪" },
    { name: "Myanmar", lat: 19.76, lng: 96.08, status: "conflict", details: "Military coup, civil unrest", gdp: "-18%", emoji: "🇲🇲" },
    { name: "Sudan", lat: 15.50, lng: 32.56, status: "conflict", details: "Internal conflict, humanitarian crisis", gdp: "N/A", emoji: "🇸🇩" },

    // ORANGE - Heavy debt/IMF loans
    { name: "Argentina", lat: -34.60, lng: -58.38, status: "debt", details: "IMF bailout, high inflation", gdp: "-2.5%", debt: "$44B IMF", emoji: "🇦🇷" },
    { name: "Pakistan", lat: 33.69, lng: 73.06, status: "debt", details: "IMF program, currency crisis", gdp: "+0.3%", debt: "$7B IMF", emoji: "🇵🇰" },
    { name: "Sri Lanka", lat: 6.93, lng: 79.85, status: "debt", details: "Debt default, IMF restructuring", gdp: "-7.8%", debt: "Default", emoji: "🇱🇰" },
    { name: "Egypt", lat: 30.04, lng: 31.24, status: "debt", details: "IMF support program", gdp: "+3.8%", debt: "$8B IMF", emoji: "🇪🇬" },
    { name: "Ghana", lat: 5.56, lng: -0.20, status: "debt", details: "Debt restructuring, IMF program", gdp: "+2.9%", debt: "$3B IMF", emoji: "🇬🇭" },
    { name: "Lebanon", lat: 33.89, lng: 35.50, status: "debt", details: "Economic collapse, banking crisis", gdp: "-21%", debt: "Default", emoji: "🇱🇧" },
    { name: "Bangladesh", lat: 23.81, lng: 90.41, status: "debt", details: "IMF program for stability", gdp: "+5.5%", debt: "$4.7B IMF", emoji: "🇧🇩" },

    // YELLOW - Recession risk
    { name: "Germany", lat: 52.52, lng: 13.41, status: "recession", details: "Technical recession, energy crisis", gdp: "-0.3%", emoji: "🇩🇪" },
    { name: "United Kingdom", lat: 51.51, lng: -0.13, status: "recession", details: "Stagflation concerns, high rates", gdp: "+0.1%", emoji: "🇬🇧" },
    { name: "Japan", lat: 35.68, lng: 139.69, status: "recession", details: "Yen weakness, aging population", gdp: "+1.9%", emoji: "🇯🇵" },
    { name: "France", lat: 48.86, lng: 2.35, status: "recession", details: "Deficit concerns, protests", gdp: "+0.7%", emoji: "🇫🇷" },
    { name: "Canada", lat: 45.42, lng: -75.70, status: "recession", details: "Housing correction, rate hikes", gdp: "+1.1%", emoji: "🇨🇦" },
    { name: "South Korea", lat: 37.57, lng: 126.98, status: "recession", details: "Export slowdown, tech sector weak", gdp: "+1.4%", emoji: "🇰🇷" },

    // GREEN - Strong economy
    { name: "India", lat: 28.61, lng: 77.21, status: "growth", details: "Fastest growing major economy", gdp: "+7.6%", emoji: "🇮🇳" },
    { name: "United States", lat: 38.91, lng: -77.04, status: "growth", details: "Resilient economy, AI boom", gdp: "+2.5%", emoji: "🇺🇸" },
    { name: "China", lat: 39.90, lng: 116.41, status: "growth", details: "Recovery from COVID, stimulus", gdp: "+5.2%", emoji: "🇨🇳" },
    { name: "Indonesia", lat: -6.21, lng: 106.85, status: "growth", details: "Strong domestic demand", gdp: "+5.1%", emoji: "🇮🇩" },
    { name: "Saudi Arabia", lat: 24.71, lng: 46.68, status: "growth", details: "Oil revenues, Vision 2030", gdp: "+0.8%", emoji: "🇸🇦" },
    { name: "UAE", lat: 25.20, lng: 55.27, status: "growth", details: "Diversified economy, tourism", gdp: "+3.4%", emoji: "🇦🇪" },
    { name: "Brazil", lat: -15.79, lng: -47.88, status: "growth", details: "Commodity exports, stable", gdp: "+2.9%", emoji: "🇧🇷" },
    { name: "Vietnam", lat: 21.03, lng: 105.85, status: "growth", details: "Manufacturing hub, FDI inflow", gdp: "+5.0%", emoji: "🇻🇳" },
    { name: "Australia", lat: -35.28, lng: 149.13, status: "growth", details: "Resources boom, China trade", gdp: "+2.1%", emoji: "🇦🇺" },
    { name: "Mexico", lat: 19.43, lng: -99.13, status: "growth", details: "Nearshoring boom, US trade", gdp: "+3.2%", emoji: "🇲🇽" },
];

const getStatusColor = (status: string): string => {
    switch (status) {
        case "war":
        case "conflict":
        case "sanctions":
            return "#ef4444";
        case "debt":
            return "#f97316";
        case "recession":
            return "#eab308";
        case "growth":
            return "#22c55e";
        default:
            return "#9ca3af";
    }
};

const getStatusLabel = (status: string): string => {
    switch (status) {
        case "war": return "⚔️ Active War";
        case "conflict": return "🔥 Conflict Zone";
        case "sanctions": return "🚫 Under Sanctions";
        case "debt": return "💰 Heavy Debt/IMF";
        case "recession": return "📉 Recession Risk";
        case "growth": return "📈 Strong Growth";
        default: return "Unknown";
    }
};

// Zoom control component
const ZoomControls = () => {
    const map = useMap();
    return (
        <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
            <button
                onClick={() => map.zoomIn()}
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg shadow-md"
                style={{ background: 'white', color: '#333' }}
            >
                +
            </button>
            <button
                onClick={() => map.zoomOut()}
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg shadow-md"
                style={{ background: 'white', color: '#333' }}
            >
                −
            </button>
            <button
                onClick={() => map.setView([20, 0], 2)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shadow-md"
                style={{ background: 'white', color: '#666' }}
            >
                ⟲
            </button>
        </div>
    );
};

export const RiskMap = () => {
    const [filter, setFilter] = useState<string>("all");
    const [selectedCountry, setSelectedCountry] = useState<typeof COUNTRY_DATA[0] | null>(null);

    const stats = {
        war: COUNTRY_DATA.filter(c => ["war", "conflict", "sanctions"].includes(c.status)).length,
        debt: COUNTRY_DATA.filter(c => c.status === "debt").length,
        recession: COUNTRY_DATA.filter(c => c.status === "recession").length,
        growth: COUNTRY_DATA.filter(c => c.status === "growth").length,
    };

    const filteredCountries = filter === "all"
        ? COUNTRY_DATA
        : COUNTRY_DATA.filter(c => {
            if (filter === "war") return ["war", "conflict", "sanctions"].includes(c.status);
            return c.status === filter;
        });

    return (
        <div className="flex flex-col gap-6 max-w-[1600px]">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-dark)' }}>
                        Global Risk Map
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                        Click markers for country details • {COUNTRY_DATA.length} countries tracked
                    </p>
                </div>
            </div>

            {/* Filter Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                    onClick={() => setFilter(filter === "war" ? "all" : "war")}
                    className={`card p-4 text-left transition-all hover:shadow-lg ${filter === "war" ? "ring-2 ring-red-500" : ""}`}
                    style={{ borderLeft: '4px solid #ef4444' }}
                >
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>War/Sanctions</div>
                    <div className="text-2xl font-bold" style={{ color: '#ef4444' }}>{stats.war}</div>
                </button>
                <button
                    onClick={() => setFilter(filter === "debt" ? "all" : "debt")}
                    className={`card p-4 text-left transition-all hover:shadow-lg ${filter === "debt" ? "ring-2 ring-orange-500" : ""}`}
                    style={{ borderLeft: '4px solid #f97316' }}
                >
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>Heavy Debt/IMF</div>
                    <div className="text-2xl font-bold" style={{ color: '#f97316' }}>{stats.debt}</div>
                </button>
                <button
                    onClick={() => setFilter(filter === "recession" ? "all" : "recession")}
                    className={`card p-4 text-left transition-all hover:shadow-lg ${filter === "recession" ? "ring-2 ring-yellow-500" : ""}`}
                    style={{ borderLeft: '4px solid #eab308' }}
                >
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>Recession Risk</div>
                    <div className="text-2xl font-bold" style={{ color: '#eab308' }}>{stats.recession}</div>
                </button>
                <button
                    onClick={() => setFilter(filter === "growth" ? "all" : "growth")}
                    className={`card p-4 text-left transition-all hover:shadow-lg ${filter === "growth" ? "ring-2 ring-green-500" : ""}`}
                    style={{ borderLeft: '4px solid #22c55e' }}
                >
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>Strong Growth</div>
                    <div className="text-2xl font-bold" style={{ color: '#22c55e' }}>{stats.growth}</div>
                </button>
            </div>

            {/* Map */}
            <div className="card shadow-lg overflow-hidden relative" style={{ height: '500px' }}>
                <MapContainer
                    center={[20, 0]}
                    zoom={2}
                    style={{ height: '100%', width: '100%' }}
                    scrollWheelZoom={true}
                    zoomControl={false}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                    <ZoomControls />

                    {filteredCountries.map((country) => (
                        <CircleMarker
                            key={country.name}
                            center={[country.lat, country.lng]}
                            radius={12}
                            fillColor={getStatusColor(country.status)}
                            fillOpacity={0.8}
                            color="#fff"
                            weight={2}
                            eventHandlers={{
                                click: () => setSelectedCountry(country)
                            }}
                        >
                            <Popup>
                                <div style={{ minWidth: '200px' }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '8px' }}>
                                        {country.emoji} {country.name}
                                    </div>
                                    <div
                                        style={{
                                            display: 'inline-block',
                                            padding: '2px 8px',
                                            borderRadius: '4px',
                                            fontSize: '12px',
                                            fontWeight: 'bold',
                                            color: '#fff',
                                            background: getStatusColor(country.status),
                                            marginBottom: '8px'
                                        }}
                                    >
                                        {getStatusLabel(country.status)}
                                    </div>
                                    <div style={{ fontSize: '13px', marginBottom: '8px' }}>{country.details}</div>
                                    <div style={{ fontSize: '12px', color: '#666' }}>
                                        GDP: <strong>{country.gdp}</strong>
                                        {country.debt && <> | Debt: <strong>{country.debt}</strong></>}
                                    </div>
                                </div>
                            </Popup>
                        </CircleMarker>
                    ))}
                </MapContainer>
            </div>

            {/* Selected Country Panel */}
            {selectedCountry && (
                <div
                    className="card p-6 shadow-xl"
                    style={{ borderTop: `4px solid ${getStatusColor(selectedCountry.status)}` }}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-4xl">{selectedCountry.emoji}</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-dark)' }}>{selectedCountry.name}</h2>
                                <span
                                    className="text-sm font-bold px-3 py-1 rounded-lg inline-block mt-1"
                                    style={{ background: getStatusColor(selectedCountry.status), color: '#fff' }}
                                >
                                    {getStatusLabel(selectedCountry.status)}
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={() => setSelectedCountry(null)}
                            className="text-2xl font-light hover:opacity-70"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            ×
                        </button>
                    </div>

                    <p className="text-base mt-4 mb-4" style={{ color: 'var(--text-body)' }}>{selectedCountry.details}</p>

                    <div className="flex gap-8">
                        <div>
                            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>GDP Growth</span>
                            <p className="text-2xl font-bold" style={{ color: 'var(--text-dark)' }}>{selectedCountry.gdp}</p>
                        </div>
                        {selectedCountry.debt && (
                            <div>
                                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Debt Status</span>
                                <p className="text-2xl font-bold" style={{ color: 'var(--text-dark)' }}>{selectedCountry.debt}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Country Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {filteredCountries.map((country) => (
                    <button
                        key={country.name}
                        onClick={() => setSelectedCountry(selectedCountry?.name === country.name ? null : country)}
                        className={`card p-4 text-left transition-all hover:shadow-lg ${selectedCountry?.name === country.name ? 'ring-2' : ''}`}
                        style={{
                            borderLeft: `4px solid ${getStatusColor(country.status)}`,
                            ...(selectedCountry?.name === country.name ? { ringColor: getStatusColor(country.status) } : {})
                        }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xl">{country.emoji}</span>
                            <span className="font-bold text-sm truncate" style={{ color: 'var(--text-dark)' }}>{country.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span
                                className="text-xs font-bold px-2 py-0.5 rounded"
                                style={{ background: getStatusColor(country.status) + '20', color: getStatusColor(country.status) }}
                            >
                                {country.status.toUpperCase()}
                            </span>
                            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>{country.gdp}</span>
                        </div>
                    </button>
                ))}
            </div>

            {/* Legend */}
            <div className="card p-4 flex flex-wrap items-center justify-center gap-6 shadow-md">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ background: '#ef4444' }}></div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-body)' }}>War/Conflict/Sanctions</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ background: '#f97316' }}></div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-body)' }}>Heavy Debt/IMF Loans</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ background: '#eab308' }}></div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-body)' }}>Recession Risk</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ background: '#22c55e' }}></div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-body)' }}>Strong Economic Growth</span>
                </div>
            </div>
        </div>
    );
};
