"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    MapPin,
    Bot,
    Users,
    DollarSign,
    TrendingUp,
    Clock,
    Timer,
    Download,
    Calendar,
    Filter,
    ChevronDown,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";

/* ─── ANIMATED COUNTER ─── */
function AnimatedCounter({
    target,
    duration = 1500,
    prefix = "",
    suffix = "",
    color = "#1a5c2e",
}: {
    target: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    color?: string;
}) {
    const [count, setCount] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.round(current));
        }, duration / steps);
        return () => clearInterval(timer);
    }, [target, duration]);

    return (
        <span className="text-2xl font-black" style={{ color }}>
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}

/* ─── MINI BAR CHART (LIVE) ─── */
function MiniBarChart({
    data,
    color = "#e8870e",
    height = 60,
}: {
    data: number[];
    color?: string;
    height?: number;
}) {
    const max = Math.max(...data);
    return (
        <div className="flex items-end gap-1" style={{ height }}>
            {data.map((val, idx) => (
                <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all duration-700 hover:opacity-80 cursor-pointer relative group"
                    style={{
                        height: `${(val / max) * 100}%`,
                        backgroundColor: color,
                        opacity: 0.6 + (val / max) * 0.4,
                    }}
                >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {val}
                    </div>
                </div>
            ))}
        </div>
    );
}

/* ─── LINE TREND (LIVE) ─── */
function LineTrend({ data, color = "#e8870e" }: { data: number[]; color?: string }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const h = 50;
    const w = 120;
    const points = data
        .map((val, idx) => `${(idx / (data.length - 1)) * w},${h - ((val - min) / range) * h}`)
        .join(" ");

    return (
        <svg width={w} height={h + 5} className="overflow-visible">
            <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {data.map((val, idx) => (
                <circle key={idx} cx={(idx / (data.length - 1)) * w} cy={h - ((val - min) / range) * h} r="2.5" fill={color} className="transition-all duration-300">
                    <title>{val}</title>
                </circle>
            ))}
        </svg>
    );
}

/* ─── HEATMAP GRID (LIVE DATA) ─── */
function FacilityHeatmap() {
    const [hoveredCell, setHoveredCell] = useState<number | null>(null);
    const [rooms, setRooms] = useState([
        { name: "Lobby A", incidents: 12, traffic: 95, sla: "high" },
        { name: "Floor 1-N", incidents: 5, traffic: 60, sla: "low" },
        { name: "Floor 1-S", incidents: 8, traffic: 75, sla: "medium" },
        { name: "Floor 2-N", incidents: 3, traffic: 40, sla: "low" },
        { name: "Floor 2-S", incidents: 14, traffic: 98, sla: "high" },
        { name: "Floor 3-N", incidents: 2, traffic: 30, sla: "low" },
        { name: "Floor 3-S", incidents: 7, traffic: 65, sla: "medium" },
        { name: "VIP Wing", incidents: 1, traffic: 20, sla: "low" },
        { name: "Basement", incidents: 6, traffic: 50, sla: "medium" },
        { name: "Cafeteria", incidents: 10, traffic: 85, sla: "high" },
        { name: "Gym Area", incidents: 9, traffic: 80, sla: "high" },
        { name: "Staff Only", incidents: 4, traffic: 35, sla: "low" },
    ]);

    // Live data simulation
    useEffect(() => {
        const t = setInterval(() => {
            setRooms((prev) =>
                prev.map((room) => {
                    const incDelta = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
                    const trafDelta = Math.floor(Math.random() * 6) - 3;
                    const newInc = Math.max(0, Math.min(20, room.incidents + incDelta));
                    const newTraffic = Math.max(10, Math.min(100, room.traffic + trafDelta));
                    const newSla = newInc >= 10 ? "high" : newInc >= 5 ? "medium" : "low";
                    return { ...room, incidents: newInc, traffic: newTraffic, sla: newSla };
                })
            );
        }, 4000);
        return () => clearInterval(t);
    }, []);

    const getHeatColor = (incidents: number) => {
        if (incidents >= 10) return "rgba(220, 38, 38, 0.6)";
        if (incidents >= 7) return "rgba(232, 135, 14, 0.5)";
        if (incidents >= 4) return "rgba(250, 204, 21, 0.4)";
        return "rgba(22, 163, 74, 0.3)";
    };

    return (
        <div className="bg-gray-100 rounded-xl p-5 h-full" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-900">Facility Heatmaps</h3>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] text-gray-500 font-medium">LIVE</span>
                </div>
            </div>
            <ul className="text-xs text-gray-600 space-y-1 mb-4">
                <li className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#1a5c2e" }} />
                    Most incidents by location
                </li>
                <li className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#e8870e" }} />
                    Highest traffic patterns
                </li>
                <li className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#dc2626" }} />
                    SLA risk zones identification
                </li>
            </ul>

            <div className="grid grid-cols-4 gap-1.5">
                {rooms.map((room, idx) => (
                    <div
                        key={idx}
                        className="relative rounded-lg p-2 cursor-pointer transition-all duration-500 border"
                        style={{
                            backgroundColor: getHeatColor(room.incidents),
                            borderColor: hoveredCell === idx ? "#1a5c2e" : "transparent",
                            transform: hoveredCell === idx ? "scale(1.05)" : "scale(1)",
                            zIndex: hoveredCell === idx ? 10 : 1,
                        }}
                        onMouseEnter={() => setHoveredCell(idx)}
                        onMouseLeave={() => setHoveredCell(null)}
                    >
                        <p className="text-[10px] font-semibold text-gray-800 truncate">{room.name}</p>
                        {hoveredCell === idx && (
                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] p-2 rounded-lg shadow-lg whitespace-nowrap z-20">
                                <p className="font-bold">{room.name}</p>
                                <p>Incidents: {room.incidents}</p>
                                <p>Traffic: {room.traffic}%</p>
                                <p>SLA Risk: {room.sla}</p>
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-3 mt-3 justify-center">
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded" style={{ backgroundColor: "rgba(22,163,74,0.3)" }} /><span className="text-[9px] text-gray-500">Low</span></div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded" style={{ backgroundColor: "rgba(250,204,21,0.4)" }} /><span className="text-[9px] text-gray-500">Medium</span></div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded" style={{ backgroundColor: "rgba(232,135,14,0.5)" }} /><span className="text-[9px] text-gray-500">High</span></div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded" style={{ backgroundColor: "rgba(220,38,38,0.6)" }} /><span className="text-[9px] text-gray-500">Critical</span></div>
            </div>
        </div>
    );
}

/* ─── ROBOT PRODUCTIVITY (LIVE) ─── */
function RobotProductivity() {
    const [barData, setBarData] = useState([22, 28, 25, 30, 27, 32, 35]);
    const [lineData, setLineData] = useState([20, 24, 22, 28, 25, 30, 35]);

    useEffect(() => {
        const t = setInterval(() => {
            setBarData((prev) => [...prev.slice(1), Math.floor(20 + Math.random() * 20)]);
            setLineData((prev) => [...prev.slice(1), Math.floor(18 + Math.random() * 22)]);
        }, 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-gray-900">Robot Productivity</h3>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <Bot className="w-5 h-5" style={{ color: "#e8870e" }} />
                </div>
            </div>
            <ul className="text-xs text-gray-600 space-y-1.5 mb-3">
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Cleans per day metrics</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Downtime cause analysis</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Maintenance efficiency tracking</li>
            </ul>
            <div className="flex items-end gap-3">
                <MiniBarChart data={barData} color="#e8870e" />
                <LineTrend data={lineData} color="#1a5c2e" />
            </div>
        </div>
    );
}

/* ─── HUMAN PRODUCTIVITY (LIVE) ─── */
function HumanProductivity() {
    const [barData, setBarData] = useState([15, 18, 20, 17, 22, 19, 24]);
    const [lineData, setLineData] = useState([18, 15, 20, 17, 22, 19, 16]);
    const [avgTime, setAvgTime] = useState(12);

    useEffect(() => {
        const t = setInterval(() => {
            setBarData((prev) => [...prev.slice(1), Math.floor(12 + Math.random() * 16)]);
            setLineData((prev) => [...prev.slice(1), Math.floor(14 + Math.random() * 12)]);
            setAvgTime(Math.floor(10 + Math.random() * 6));
        }, 6000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-gray-900">Human Productivity</h3>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <Users className="w-5 h-5" style={{ color: "#e8870e" }} />
                </div>
            </div>
            <ul className="text-xs text-gray-600 space-y-1.5 mb-3">
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Tasks completed tracking</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Time per task analysis</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Workload distribution insights</li>
            </ul>
            <div className="flex items-center gap-3">
                <MiniBarChart data={barData} color="#e8870e" />
                <div className="flex flex-col items-center">
                    <Timer className="w-8 h-8 text-gray-400" />
                    <span className="text-[10px] text-gray-500 mt-1">Avg: {avgTime}m</span>
                </div>
                <LineTrend data={lineData} color="#e8870e" />
            </div>
        </div>
    );
}

/* ─── COST & ROI (LIVE) ─── */
function CostROI() {
    const [laborHours, setLaborHours] = useState(1596);
    const [roiBar, setRoiBar] = useState(72);

    useEffect(() => {
        const t = setInterval(() => {
            setLaborHours((p) => p + Math.floor(Math.random() * 3));
            setRoiBar((p) => Math.min(100, Math.max(60, p + (Math.random() > 0.5 ? 1 : -1))));
        }, 8000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-gray-900">Cost &amp; ROI Analysis</h3>
                <DollarSign className="w-5 h-5" style={{ color: "#1a5c2e" }} />
            </div>
            <ul className="text-xs text-gray-600 space-y-1.5 mb-3">
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Labor hours saved</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Robot ROI calculations</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-900" />Incident response improvements</li>
            </ul>
            <div className="flex items-center justify-between">
                <div>
                    <AnimatedCounter target={laborHours} color="#1a5c2e" />
                    <p className="text-xs text-gray-500 mt-0.5">Labor hours saved</p>
                </div>
                <div className="text-right">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-gray-600">ROI =</span>
                        <span className="text-sm font-mono text-gray-700">% × €</span>
                    </div>
                    <div className="mt-1.5">
                        <div className="text-[10px] text-gray-500 mb-0.5">
                            Incident response: {roiBar}%
                        </div>
                        <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${roiBar}%`, backgroundColor: "#1a5c2e" }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function AnalyticsPerformanceReporting() {
    const [dateRange, setDateRange] = useState("Last 7 days");
    const [showFilter, setShowFilter] = useState(false);

    // Live KPI values
    const [kpis, setKpis] = useState([
        { label: "Avg Cleans/Day", value: 32, display: "32", trend: "+8%", up: true },
        { label: "Avg Response", value: 4.2, display: "4.2m", trend: "-12%", up: false },
        { label: "SLA Compliance", value: 98.2, display: "98.2%", trend: "+2.1%", up: true },
        { label: "Cost per Clean", value: 2.40, display: "$2.40", trend: "-5%", up: false },
    ]);

    useEffect(() => {
        const t = setInterval(() => {
            setKpis((prev) =>
                prev.map((kpi) => {
                    if (kpi.label === "Avg Cleans/Day") {
                        const v = Math.max(25, Math.min(40, kpi.value + (Math.random() > 0.5 ? 1 : -1)));
                        return { ...kpi, value: v, display: `${Math.round(v)}` };
                    }
                    if (kpi.label === "Avg Response") {
                        const v = Math.max(2, Math.min(8, kpi.value + (Math.random() - 0.5) * 0.3));
                        return { ...kpi, value: v, display: `${v.toFixed(1)}m` };
                    }
                    if (kpi.label === "SLA Compliance") {
                        const v = Math.max(90, Math.min(100, kpi.value + (Math.random() - 0.4) * 0.5));
                        return { ...kpi, value: v, display: `${v.toFixed(1)}%` };
                    }
                    if (kpi.label === "Cost per Clean") {
                        const v = Math.max(1.5, Math.min(4, kpi.value + (Math.random() - 0.5) * 0.1));
                        return { ...kpi, value: v, display: `$${v.toFixed(2)}` };
                    }
                    return kpi;
                })
            );
        }, 4000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Analytics and Performance Reporting
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-500">Live data — updates every few seconds</span>
                </div>
            </div>

            {/* Filter Controls */}
            <div className="flex items-center justify-between bg-white rounded-xl p-3" style={{ border: "1px solid #e5e7eb" }}>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
                        >
                            <Calendar className="w-4 h-4" />
                            {dateRange}
                            <ChevronDown className={`w-3 h-3 transition-transform ${showFilter ? "rotate-180" : ""}`} />
                        </button>
                        {showFilter && (
                            <div className="absolute top-full mt-1 left-0 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20 w-40">
                                {["Today", "Last 7 days", "Last 30 days", "This Quarter", "Custom"].map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => { setDateRange(opt); setShowFilter(false); }}
                                        className={`w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50 transition-colors ${dateRange === opt ? "font-medium" : "text-gray-600"}`}
                                        style={{ color: dateRange === opt ? "#1a5c2e" : undefined }}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                </div>
                <button
                    className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
                    style={{ backgroundColor: "#1a5c2e" }}
                >
                    <Download className="w-4 h-4" /> Export Report
                </button>
            </div>

            {/* KPI Trend Cards (LIVE) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {kpis.map((kpi, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-300" style={{ border: "1px solid #e5e7eb" }}>
                        <p className="text-xs text-gray-500 mb-1">{kpi.label}</p>
                        <p className="text-xl font-bold transition-all duration-500" style={{ color: "#1a5c2e" }}>
                            {kpi.display}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                            {kpi.up ? <ArrowUpRight className="w-3 h-3 text-green-500" /> : <ArrowDownRight className="w-3 h-3 text-green-500" />}
                            <span className="text-xs text-green-600 font-medium">{kpi.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2">
                    <FacilityHeatmap />
                </div>
                <div className="lg:col-span-3 space-y-6">
                    <RobotProductivity />
                    <HumanProductivity />
                    <CostROI />
                </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-100 rounded-xl p-4 text-center" style={{ border: "1px solid #e5e7eb" }}>
                <p className="text-sm font-semibold text-gray-700">Trend Reports for Facility managers</p>
                <p className="text-xs text-gray-500 mt-1">Automated weekly reports • Custom date ranges • Export to PDF/CSV</p>
            </div>
        </div>
    );
}
