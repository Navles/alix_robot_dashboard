"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
    MapPin,
    Bot,
    Users,
    DollarSign,
    TrendingUp,
    Timer,
    Download,
    Calendar,
    ChevronDown,
    ArrowUpRight,
    ArrowDownRight,
    Loader2,
    Flame,
    ThermometerSun,
    Activity,
} from "lucide-react";
import { useFleetSimulation } from "../hooks/useFleetSimulation";
import RestroomOverlay from "./RestroomOverlay";
import { restroomUnits } from "../data";

/* ─── DATA GENERATORS PER DATE RANGE ─── */
function generateKPIs(range: string) {
    const seed: Record<string, { cleans: number; response: number; sla: number; cost: number }> = {
        "Today": { cleans: 28, response: 3.8, sla: 99.1, cost: 2.10 },
        "Last 7 days": { cleans: 32, response: 4.2, sla: 98.2, cost: 2.40 },
        "Last 30 days": { cleans: 30, response: 4.8, sla: 96.5, cost: 2.65 },
        "This Quarter": { cleans: 29, response: 5.1, sla: 95.8, cost: 2.80 },
        "Custom": { cleans: 31, response: 4.5, sla: 97.0, cost: 2.50 },
    };
    const s = seed[range] || seed["Last 7 days"];
    return [
        { label: "Avg Cleans/Day", value: s.cleans, display: `${s.cleans}`, trend: "+8%", up: true },
        { label: "Avg Response", value: s.response, display: `${s.response}m`, trend: "-12%", up: false },
        { label: "SLA Compliance", value: s.sla, display: `${s.sla}%`, trend: "+2.1%", up: true },
        { label: "Cost per Clean", value: s.cost, display: `$${s.cost.toFixed(2)}`, trend: "-5%", up: false },
    ];
}

function generateBarData(range: string) {
    const bases: Record<string, number[]> = {
        "Today": [18, 22, 26, 30, 28, 32, 35],
        "Last 7 days": [22, 28, 25, 30, 27, 32, 35],
        "Last 30 days": [20, 24, 28, 26, 30, 28, 33],
        "This Quarter": [18, 22, 25, 28, 30, 32, 34],
        "Custom": [24, 26, 28, 30, 27, 29, 31],
    };
    return bases[range] || bases["Last 7 days"];
}

function generateLineData(range: string) {
    const bases: Record<string, number[]> = {
        "Today": [22, 26, 24, 30, 28, 34, 38],
        "Last 7 days": [20, 24, 22, 28, 25, 30, 35],
        "Last 30 days": [18, 20, 24, 22, 26, 28, 30],
        "This Quarter": [16, 20, 22, 24, 26, 28, 32],
        "Custom": [20, 22, 26, 24, 28, 30, 33],
    };
    return bases[range] || bases["Last 7 days"];
}

function generateHeatmapData(range: string) {
    const multiplier: Record<string, number> = {
        "Today": 0.8, "Last 7 days": 1, "Last 30 days": 1.2, "This Quarter": 1.3, "Custom": 1.1,
    };
    const m = multiplier[range] || 1;
    return [
        { name: "Lobby A", incidents: Math.round(12 * m), traffic: Math.round(95 * m) > 100 ? 100 : Math.round(95 * m) },
        { name: "Floor 1-N", incidents: Math.round(5 * m), traffic: Math.round(60 * m) > 100 ? 100 : Math.round(60 * m) },
        { name: "Floor 1-S", incidents: Math.round(8 * m), traffic: Math.round(75 * m) > 100 ? 100 : Math.round(75 * m) },
        { name: "Floor 2-N", incidents: Math.round(3 * m), traffic: Math.round(40 * m) > 100 ? 100 : Math.round(40 * m) },
        { name: "Floor 2-S", incidents: Math.round(14 * m), traffic: Math.round(98 * m) > 100 ? 100 : Math.round(98 * m) },
        { name: "Floor 3-N", incidents: Math.round(2 * m), traffic: Math.round(30 * m) > 100 ? 100 : Math.round(30 * m) },
        { name: "Floor 3-S", incidents: Math.round(7 * m), traffic: Math.round(65 * m) > 100 ? 100 : Math.round(65 * m) },
        { name: "VIP Wing", incidents: Math.round(1 * m), traffic: Math.round(20 * m) > 100 ? 100 : Math.round(20 * m) },
        { name: "Basement", incidents: Math.round(6 * m), traffic: Math.round(50 * m) > 100 ? 100 : Math.round(50 * m) },
        { name: "Cafeteria", incidents: Math.round(10 * m), traffic: Math.round(85 * m) > 100 ? 100 : Math.round(85 * m) },
        { name: "Gym Area", incidents: Math.round(9 * m), traffic: Math.round(80 * m) > 100 ? 100 : Math.round(80 * m) },
        { name: "Staff Only", incidents: Math.round(4 * m), traffic: Math.round(35 * m) > 100 ? 100 : Math.round(35 * m) },
    ];
}

/* ─── MINI BAR CHART ─── */
function MiniBarChart({ data, color = "#e8870e", height = 60 }: { data: number[]; color?: string; height?: number }) {
    const max = Math.max(...data);
    return (
        <div className="flex items-end gap-1" style={{ height }}>
            {data.map((val, idx) => (
                <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all duration-700 hover:opacity-80 cursor-pointer relative group"
                    style={{ height: `${(val / max) * 100}%`, backgroundColor: color, opacity: 0.6 + (val / max) * 0.4 }}
                >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {val}
                    </div>
                </div>
            ))}
        </div>
    );
}

/* ─── LINE TREND ─── */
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

/* ─── FACILITY HEATMAP MAP (replaces grid heatmap) ─── */
// Heat consumption data mapped to zones in the facility map
const HEAT_ZONES = [
    { label: "Main Entry", x: 10, y: 5, w: 30, h: 12, heat: 95, level: "critical" },
    { label: "Restroom A", x: 5, y: 22, w: 22, h: 18, heat: 78, level: "high" },
    { label: "Restroom B", x: 72, y: 22, w: 22, h: 18, heat: 62, level: "medium" },
    { label: "Corridor N", x: 30, y: 15, w: 38, h: 10, heat: 85, level: "critical" },
    { label: "Corridor S", x: 30, y: 50, w: 38, h: 10, heat: 55, level: "medium" },
    { label: "Staff Area", x: 10, y: 70, w: 25, h: 18, heat: 30, level: "low" },
    { label: "VIP Zone", x: 68, y: 70, w: 25, h: 18, heat: 22, level: "low" },
    { label: "Storage", x: 40, y: 78, w: 20, h: 15, heat: 42, level: "medium" },
];

const HEAT_COLORS: Record<string, { bg: string; border: string; glow: string; badge: string; badgeText: string }> = {
    critical: { bg: "rgba(220,38,38,0.22)", border: "rgba(220,38,38,0.55)", glow: "0 0 18px rgba(220,38,38,0.3)", badge: "#fef2f2", badgeText: "#dc2626" },
    high: { bg: "rgba(234,88,12,0.18)", border: "rgba(234,88,12,0.45)", glow: "0 0 14px rgba(234,88,12,0.25)", badge: "#fff7ed", badgeText: "#ea580c" },
    medium: { bg: "rgba(234,179,8,0.16)", border: "rgba(234,179,8,0.40)", glow: "0 0 10px rgba(234,179,8,0.2)", badge: "#fefce8", badgeText: "#ca8a04" },
    low: { bg: "rgba(22,163,74,0.12)", border: "rgba(22,163,74,0.30)", glow: "none", badge: "#f0fdf4", badgeText: "#16a34a" },
};

function FacilityHeatmapMap({ heatRooms }: { heatRooms: { name: string; incidents: number; traffic: number }[] }) {
    const { restroomLiveZones, restroomRobotRoute } = useFleetSimulation();
    const [hoveredZone, setHoveredZone] = useState<number | null>(null);
    const allZones = restroomLiveZones;

    const criticalCount = heatRooms.filter(r => r.traffic >= 85).length;
    const highCount = heatRooms.filter(r => r.traffic >= 65 && r.traffic < 85).length;
    const avgTraffic = Math.round(heatRooms.reduce((s, r) => s + r.traffic, 0) / heatRooms.length);

    return (
        <div className="bg-white rounded-xl p-5 h-full flex flex-col" style={{ border: "1px solid #e5e7eb" }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#fff1f2" }}>
                        <ThermometerSun className="w-4 h-4" style={{ color: "#dc2626" }} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 leading-none">Heat Consumption Map</h3>
                        <p className="text-[9px] text-gray-400 mt-0.5">Facility live view · thermal overlay</p>
                    </div>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[9px] font-bold text-red-500 uppercase tracking-wider">Live</span>
                </div>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="rounded-lg px-2 py-1.5 text-center" style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}>
                    <p className="text-lg font-black" style={{ color: "#dc2626" }}>{criticalCount}</p>
                    <p className="text-[8px] font-bold text-red-400 uppercase tracking-wide">Critical</p>
                </div>
                <div className="rounded-lg px-2 py-1.5 text-center" style={{ backgroundColor: "#fff7ed", border: "1px solid #fed7aa" }}>
                    <p className="text-lg font-black" style={{ color: "#ea580c" }}>{highCount}</p>
                    <p className="text-[8px] font-bold text-orange-400 uppercase tracking-wide">High</p>
                </div>
                <div className="rounded-lg px-2 py-1.5 text-center" style={{ backgroundColor: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                    <p className="text-lg font-black" style={{ color: "#16a34a" }}>{avgTraffic}%</p>
                    <p className="text-[8px] font-bold text-green-400 uppercase tracking-wide">Avg Load</p>
                </div>
            </div>

            {/* Map Container with heat overlays */}
            <div className="flex-1 relative rounded-xl overflow-hidden" style={{ border: "1px solid #e5e7eb", minHeight: "260px" }}>
                {/* Base Facility Map (same as Command Center) */}
                <RestroomOverlay
                    zones={allZones}
                    robotRoute={restroomRobotRoute}
                />

                {/* Heat Consumption Overlay layer */}
                <div className="absolute inset-0 z-30 pointer-events-none">
                    {HEAT_ZONES.map((zone, idx) => {
                        const c = HEAT_COLORS[zone.level];
                        const isHov = hoveredZone === idx;
                        return (
                            <div
                                key={idx}
                                className="absolute transition-all duration-500 pointer-events-auto cursor-pointer"
                                style={{
                                    left: `${zone.x}%`, top: `${zone.y}%`,
                                    width: `${zone.w}%`, height: `${zone.h}%`,
                                    backgroundColor: c.bg,
                                    border: `1.5px solid ${c.border}`,
                                    borderRadius: "8px",
                                    boxShadow: isHov ? c.glow : "none",
                                    transform: isHov ? "scale(1.03)" : "scale(1)",
                                    zIndex: isHov ? 50 : 30,
                                }}
                                onMouseEnter={() => setHoveredZone(idx)}
                                onMouseLeave={() => setHoveredZone(null)}
                            >
                                {/* Zone label pill */}
                                <div
                                    className="absolute top-1 left-1 flex items-center gap-1 px-1.5 py-0.5 rounded-md"
                                    style={{ backgroundColor: c.badge, border: `1px solid ${c.border}` }}
                                >
                                    <Flame className="w-2.5 h-2.5" style={{ color: c.badgeText }} />
                                    <span className="text-[8px] font-black uppercase tracking-wide" style={{ color: c.badgeText }}>
                                        {zone.label}
                                    </span>
                                </div>
                                {/* Heat bar at bottom */}
                                <div className="absolute bottom-1 left-1 right-1 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.4)" }}>
                                    <div
                                        className="h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${zone.heat}%`, backgroundColor: c.badgeText }}
                                    />
                                </div>
                                {/* Tooltip on hover */}
                                {isHov && (
                                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900 text-white rounded-lg px-2.5 py-1.5 shadow-xl whitespace-nowrap z-50 pointer-events-none">
                                        <p className="text-[10px] font-bold">{zone.label}</p>
                                        <p className="text-[9px] text-gray-300">Heat Load: {zone.heat}% · <span className="capitalize font-semibold">{zone.level}</span></p>
                                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45" />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-3 mt-3 justify-center flex-wrap">
                {[
                    { label: "Low", color: "rgba(22,163,74,0.5)" },
                    { label: "Medium", color: "rgba(234,179,8,0.6)" },
                    { label: "High", color: "rgba(234,88,12,0.6)" },
                    { label: "Critical", color: "rgba(220,38,38,0.65)" },
                ].map(({ label, color }) => (
                    <div key={label} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                        <span className="text-[9px] font-medium text-gray-500">{label}</span>
                    </div>
                ))}
                <div className="ml-auto flex items-center gap-1">
                    <Activity className="w-2.5 h-2.5 text-gray-400" />
                    <span className="text-[8px] text-gray-400">Heat Consumption Areas</span>
                </div>
            </div>
        </div>
    );

}

/* ─── ROBOT PRODUCTIVITY ─── */
function RobotProductivity({ barData, lineData }: { barData: number[]; lineData: number[] }) {
    return (
        <div className="bg-white rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">Robot Productivity</h3>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <Bot className="w-4 h-4" style={{ color: "#e8870e" }} />
                </div>
            </div>
            <div className="flex items-end gap-4">
                <div className="flex-1">
                    <MiniBarChart data={barData} color="#e8870e" />
                </div>
                <div className="flex-1">
                    <LineTrend data={lineData} color="#1a5c2e" />
                </div>
            </div>
        </div>
    );
}

/* ─── HUMAN PRODUCTIVITY ─── */
function HumanProductivity({ barData, lineData, avgTime }: { barData: number[]; lineData: number[]; avgTime: number }) {
    return (
        <div className="bg-white rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">Human Productivity</h3>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <Users className="w-4 h-4" style={{ color: "#e8870e" }} />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex-1">
                    <MiniBarChart data={barData} color="#e8870e" />
                </div>
                <div className="flex flex-col items-center px-3">
                    <Timer className="w-6 h-6 text-gray-400" />
                    <span className="text-[10px] text-gray-500 mt-1">Avg: {avgTime}m</span>
                </div>
                <div className="flex-1">
                    <LineTrend data={lineData} color="#e8870e" />
                </div>
            </div>
        </div>
    );
}

/* ─── COST & ROI ─── */
function CostROI({ laborHours, roiBar }: { laborHours: number; roiBar: number }) {
    return (
        <div className="bg-white rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">Cost & ROI Analysis</h3>
                <DollarSign className="w-4 h-4" style={{ color: "#1a5c2e" }} />
            </div>
            <div className="flex items-center justify-between">
                <div>
                    <span className="text-2xl font-black" style={{ color: "#1a5c2e" }}>
                        {laborHours.toLocaleString()}
                    </span>
                    <p className="text-xs text-gray-500 mt-0.5">Labor hours saved</p>
                </div>
                <div className="text-right">
                    <div className="text-[10px] text-gray-500 mb-1">Incident response: {roiBar}%</div>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${roiBar}%`, backgroundColor: "#1a5c2e" }} />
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
    const [loading, setLoading] = useState(false);

    // Data state — driven from dateRange
    const [kpis, setKpis] = useState(generateKPIs("Last 7 days"));
    const [robotBar, setRobotBar] = useState(generateBarData("Last 7 days"));
    const [robotLine, setRobotLine] = useState(generateLineData("Last 7 days"));
    const [humanBar, setHumanBar] = useState([15, 18, 20, 17, 22, 19, 24]);
    const [humanLine, setHumanLine] = useState([18, 15, 20, 17, 22, 19, 16]);
    const [avgTime, setAvgTime] = useState(12);
    const [heatmapData, setHeatmapData] = useState(generateHeatmapData("Last 7 days"));
    const [laborHours, setLaborHours] = useState(1596);
    const [roiBar, setRoiBar] = useState(72);

    // When date range changes, simulate loading and regenerate data
    const handleDateChange = useCallback((newRange: string) => {
        setDateRange(newRange);
        setShowFilter(false);
        setLoading(true);

        setTimeout(() => {
            setKpis(generateKPIs(newRange));
            setRobotBar(generateBarData(newRange));
            setRobotLine(generateLineData(newRange));
            setHeatmapData(generateHeatmapData(newRange));

            // Generate different human data per range
            const humanMul: Record<string, number> = { "Today": 0.85, "Last 7 days": 1, "Last 30 days": 1.15, "This Quarter": 1.25, "Custom": 1.05 };
            const m = humanMul[newRange] || 1;
            setHumanBar([15, 18, 20, 17, 22, 19, 24].map((v) => Math.round(v * m)));
            setHumanLine([18, 15, 20, 17, 22, 19, 16].map((v) => Math.round(v * m)));
            setAvgTime(Math.round(12 * m));

            const laborMap: Record<string, number> = { "Today": 228, "Last 7 days": 1596, "Last 30 days": 6840, "This Quarter": 20520, "Custom": 4104 };
            setLaborHours(laborMap[newRange] || 1596);
            const roiMap: Record<string, number> = { "Today": 68, "Last 7 days": 72, "Last 30 days": 76, "This Quarter": 80, "Custom": 74 };
            setRoiBar(roiMap[newRange] || 72);

            setLoading(false);
        }, 600);
    }, []);

    // Live KPI tick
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

    // Live bar/line tick
    useEffect(() => {
        const t = setInterval(() => {
            setRobotBar((prev) => [...prev.slice(1), Math.floor(20 + Math.random() * 20)]);
            setRobotLine((prev) => [...prev.slice(1), Math.floor(18 + Math.random() * 22)]);
            setHumanBar((prev) => [...prev.slice(1), Math.floor(12 + Math.random() * 16)]);
            setHumanLine((prev) => [...prev.slice(1), Math.floor(14 + Math.random() * 12)]);
            setAvgTime(Math.floor(10 + Math.random() * 6));
            setLaborHours((p) => p + Math.floor(Math.random() * 3));
            setRoiBar((p) => Math.min(100, Math.max(60, p + (Math.random() > 0.5 ? 1 : -1))));
        }, 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="space-y-5">
            {/* Header */}
            {/* <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Analytics & Performance
                </h2>
                <div className="flex items-center justify-center gap-1.5 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-500">Live data</span>
                </div>
            </div> */}

            {/* Filter Bar */}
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
                                        onClick={() => handleDateChange(opt)}
                                        className={`w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50 transition-colors ${dateRange === opt ? "font-medium" : "text-gray-600"}`}
                                        style={{ color: dateRange === opt ? "#1a5c2e" : undefined }}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <button
                    className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
                    style={{ backgroundColor: "#1a5c2e" }}
                >
                    <Download className="w-4 h-4" /> Export Report
                </button>
            </div>

            {/* Loading overlay */}
            {loading && (
                <div className="flex items-center justify-center gap-2 py-3">
                    <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#1a5c2e" }} />
                    <span className="text-sm text-gray-500">Loading {dateRange} data...</span>
                </div>
            )}

            {/* KPI Cards */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 transition-opacity duration-300 ${loading ? "opacity-40" : "opacity-100"}`}>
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
            <div className={`grid grid-cols-1 lg:grid-cols-5 gap-5 transition-opacity duration-300 ${loading ? "opacity-40" : "opacity-100"}`}>
                <div className="lg:col-span-2">
                    <FacilityHeatmapMap heatRooms={heatmapData} />
                </div>
                <div className="lg:col-span-3 space-y-5">
                    <RobotProductivity barData={robotBar} lineData={robotLine} />
                    <HumanProductivity barData={humanBar} lineData={humanLine} avgTime={avgTime} />
                    <CostROI laborHours={laborHours} roiBar={roiBar} />
                </div>
            </div>

            {/* Footer */}
            <div className="bg-white rounded-xl p-4 text-center" style={{ border: "1px solid #e5e7eb" }}>
                <p className="text-sm font-semibold text-gray-700">Trend Reports for Facility managers</p>
                <p className="text-xs text-gray-500 mt-1">Automated weekly reports • Custom date ranges • Export to PDF/CSV</p>
            </div>
        </div>
    );
}
