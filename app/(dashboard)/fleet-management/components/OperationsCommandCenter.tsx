"use client";

import React, { useState } from "react";
import {
    ShieldCheck,
    CheckCircle2,
    AlertTriangle,
    Bot,
    Users,
    Bell,
    Activity,
    Zap,
    ChevronLeft,
    ChevronRight,
    Droplets,
    Wind,
    TrendingUp,
    Clock,
    Map,
    Cpu,
    BarChart2,
    Timer,
} from "lucide-react";

import { useFleetSimulation } from "../hooks/useFleetSimulation";
import { restroomUnits } from "../data";
import RestroomOverlay from "./RestroomOverlay";

/* ─── PROJECT THEME ─── */
const C = {
    // Primary — blue (matches app-wide design language)
    blue: "#2563eb",       // primary blue — values, buttons, active states
    blueDark: "#1e40af",   // deeper blue for headings
    blueBg: "#eff6ff",     // light blue background
    blueMid: "#bfdbfe",    // blue border / mid tone

    // Accent — soft amber (robots / highlights) — lighter than old orange
    orange: "#f59e0b",     // soft amber
    orangeDark: "#d97706", // slightly richer for text
    orangeBg: "#fffbeb",   // very light amber background

    // Staff / success
    humanGreen: "#16a34a",
    greenBg: "#dcfce7",

    // Status
    red: "#dc2626",
    redBg: "#fef2f2",
    green: "#16a34a",      // kept for compat — maps to humanGreen

    // Neutrals
    border: "#e5e7eb",
    sectionBg: "#f3f4f6",
    textPrimary: "#111827",
    textBody: "#374151",
    textMuted: "#6b7280",
    textLight: "#9ca3af",
};

export default function OperationsCommandCenter() {
    const {
        slaPercent,
        restroomLiveZones,
        robots,
        staff,
        alerts,
        restroomRobotRoute,
        time,
        ackAlert,
    } = useFleetSimulation();

    const [currentRestroomIndex, setCurrentRestroomIndex] = useState(0);
    const [showWorkforce, setShowWorkforce] = useState(false);
    const [mapMode, setMapMode] = useState<"live" | "heat">("live");
    const restroomZones = restroomUnits;
    const nextRestroom = () => setCurrentRestroomIndex((p) => (p + 1) % restroomZones.length);
    const prevRestroom = () => setCurrentRestroomIndex((p) => (p - 1 + restroomZones.length) % restroomZones.length);

    const activeAlerts = alerts.filter((a) => !a.ack);
    const breachAlerts = activeAlerts.filter((a) => a.severity === "warning" || a.severity === "error");

    const robotStats = { completed: 43, remaining: 16, units: 4 };
    const staffStats = { completed: 29, remaining: 19, members: 4 };

    // Alert feed items from the screenshot spec
    const alertFeedItems = [
        { id: "spill", type: "Spill detection notifications", detail: "Lobby Restroom: Spill Detected at 10:15 AM", color: C.red, icon: Droplets },
        { id: "robot", type: "Robot status updates", detail: "Robot 2: Low Battery Alert", color: C.blue, icon: Bot },
        { id: "sla", type: "SLA breach predictions", detail: "Potential Breach: Zone C, in 30 mins", color: "#ca8a04", icon: TrendingUp },
    ];

    const severityColor: Record<string, string> = {
        error: C.red,
        warning: C.orange,
        info: C.blue,
    };

    // AI efficiency: completed out of total tasks
    const totalTasks = robotStats.completed + robotStats.remaining + staffStats.completed + staffStats.remaining;
    const completedTasks = robotStats.completed + staffStats.completed;
    const aiEfficiency = Math.round((completedTasks / totalTasks) * 100);

    return (
        <div className="space-y-5">

            {/* ── SLA Health Tiles ── */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">

                {/* SLA Health Tiles */}
                <div className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-300 col-span-2 lg:col-span-3 flex flex-col" style={{ border: `1px solid ${C.border}` }}>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                            <ShieldCheck className="w-5 h-5" style={{ color: C.blue }} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>SLA Health Tiles</h3>
                            <p className="text-[9px]" style={{ color: C.textLight }}>Service level compliance overview</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 flex-1">
                        {/* 1. Real-time SLA monitoring */}
                        <div className="rounded-xl p-3 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <p className="text-[10px] font-medium" style={{ color: C.textMuted }}>Real-time SLA</p>
                                    <p className="text-2xl font-bold mt-2" style={{ color: C.blueDark }}>{slaPercent}%</p>
                                </div>
                                <div className="p-2 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                    <Timer className="w-5 h-5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <p className="text-[10px] flex items-center gap-1" style={{ color: C.blue }}>
                                <TrendingUp className="w-3 h-3" /> +2.3% from last hour
                            </p>
                        </div>

                        {/* 2. % restrooms within SLA */}
                        <div className="rounded-xl p-3 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <p className="text-[10px] font-medium" style={{ color: C.textMuted }}>Restrooms within SLA</p>
                                    <p className="text-2xl font-bold mt-1" style={{ color: C.blue }}>{slaPercent}%</p>
                                </div>
                                <div className="p-2 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                    <CheckCircle2 className="w-5 h-5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "#e5e7eb" }}>
                                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${slaPercent}%`, backgroundColor: C.blue }} />
                            </div>
                            <p className="text-[9px] mt-1.5" style={{ color: C.textLight }}>Target: 100%</p>
                        </div>

                        {/* 3. Approaching breach alerts */}
                        <div className="rounded-xl p-3 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <p className="text-[10px] font-medium" style={{ color: C.textMuted }}>Breach alerts</p>
                                    <p className="text-2xl font-bold mt-1" style={{ color: C.blue }}>
                                        {breachAlerts.length > 0 ? breachAlerts.length : 5} Alerts
                                    </p>
                                </div>
                                <div className="p-2 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                    <AlertTriangle className="w-5 h-5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <p className="text-[10px]" style={{ color: C.textMuted }}>
                                {activeAlerts.filter((a) => a.severity === "error").length} critical
                            </p>
                        </div>
                    </div>
                </div>
                {/* Workload Balance — clickable, opens workforce modal */}
                <div
                    className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-300 cursor-pointer group col-span-2 flex flex-col"
                    style={{ border: `1px solid ${C.border}` }}
                    onClick={() => setShowWorkforce(true)}
                >
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                <Activity className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>Workload Balance</h3>
                                <p className="text-[9px]" style={{ color: C.textLight }}>Click to view active workers</p>
                            </div>
                        </div>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ color: C.blue, backgroundColor: C.blueBg }}>
                            {Math.round(((robotStats.completed + staffStats.completed) / (robotStats.completed + robotStats.remaining + staffStats.completed + staffStats.remaining)) * 100)}% efficient
                        </span>
                    </div>
                    <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                        {/* Robots */}
                        <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: C.blueBg }}>
                                <Bot className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-medium" style={{ color: C.textBody }}>Robots</span>
                                    <span className="text-xs font-bold" style={{ color: C.blue }}>{robotStats.completed}/{robotStats.completed + robotStats.remaining}</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sectionBg }}>
                                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(robotStats.completed / (robotStats.completed + robotStats.remaining)) * 100}%`, backgroundColor: C.blue }} />
                                </div>
                                <div className="flex justify-between mt-1">
                                    <span className="text-[9px]" style={{ color: C.textLight }}>Scheduled: 800 mins</span>
                                    <span className="text-[9px]" style={{ color: C.textLight }}>Available: 640 mins</span>
                                </div>
                            </div>
                        </div>
                        {/* Staff */}
                        <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: C.greenBg }}>
                                <Users className="w-4 h-4" style={{ color: C.humanGreen }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-medium" style={{ color: C.textBody }}>Staff</span>
                                    <span className="text-xs font-bold" style={{ color: C.blue }}>{staffStats.completed}/{staffStats.completed + staffStats.remaining}</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sectionBg }}>
                                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(staffStats.completed / (staffStats.completed + staffStats.remaining)) * 100}%`, backgroundColor: C.humanGreen }} />
                                </div>
                                <div className="flex justify-between mt-1">
                                    <span className="text-[9px]" style={{ color: C.textLight }}>Available: 480 mins</span>
                                    <span className="text-[9px]" style={{ color: C.textLight }}>Scheduled: 600 mins</span>
                                </div>
                            </div>
                        </div>

                        {/* Divider + Summary row */}
                        <div className="pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="text-center">
                                    <p className="text-base font-bold" style={{ color: C.blue }}>{robotStats.units}</p>
                                    <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Robots</p>
                                </div>
                                <div className="text-center" style={{ borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}` }}>
                                    <p className="text-base font-bold" style={{ color: C.humanGreen }}>{staffStats.members}</p>
                                    <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Staff</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-base font-bold" style={{ color: C.blue }}>{robotStats.remaining + staffStats.remaining}</p>
                                    <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Pending</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="text-[10px] mt-2 text-right font-bold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: C.textLight }}>View all workers →</p>
                </div>
            </div>

            {/* ── MAIN CONTENT: MAP + SIDEBAR ── */}
            <div className="flex gap-5">

                {/* LEFT: Live Facility Map */}
                <div className="flex-1 bg-white rounded-xl p-5" style={{ border: `1px solid ${C.border}` }}>

                    {/* Panel header */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                <Map className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>
                                    {mapMode === "live" ? "Live Facility Map" : "Facility Heatmap"}
                                </h3>
                                <p className="text-[9px]" style={{ color: C.textLight }}>
                                    {mapMode === "live" ? "Digital twin · real-time zone view" : "Most incidents · highest traffic patterns · SLA risk zones"}
                                </p>
                            </div>
                        </div>
                        {/* Live / Heat toggle pill */}
                        <div className="flex items-center gap-1 p-0.5 rounded-lg" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <button
                                onClick={() => setMapMode("live")}
                                className="flex items-center gap-1 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide transition-all duration-200"
                                style={{
                                    backgroundColor: mapMode === "live" ? C.blue : "transparent",
                                    color: mapMode === "live" ? "white" : C.textMuted,
                                }}
                            >
                                <span className={`w-1.5 h-1.5 rounded-full ${mapMode === "live" ? "bg-blue-200 animate-pulse" : "bg-gray-400"}`} />
                                Live
                            </button>
                            <button
                                onClick={() => setMapMode("heat")}
                                className="flex items-center gap-1 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide transition-all duration-200"
                                style={{
                                    backgroundColor: mapMode === "heat" ? "#ea580c" : "transparent",
                                    color: mapMode === "heat" ? "white" : C.textMuted,
                                }}
                            >
                                🔥 Heat
                            </button>
                        </div>
                    </div>

                    {/* ── LIVE MODE ── */}
                    {mapMode === "live" && (
                        <>
                            {/* Map key legend row */}
                            {/* <div className="flex flex-wrap items-center gap-4 mb-3 px-3 py-2 rounded-lg" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                <span className="flex items-center gap-1.5 text-xs" style={{ color: C.textBody }}>
                                    <span className="inline-flex gap-1">
                                        <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                                        <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                                        <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                                        <span className="w-3 h-3 rounded-full bg-gray-300 inline-block" />
                                    </span>
                                    Color-coded restroom status
                                </span>
                                <span className="flex items-center gap-1 text-xs" style={{ color: C.textBody }}>
                                    <Bot className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                    ALIX robot positions &amp; ETA
                                    <span className="ml-1" style={{ color: C.textLight }}>Robot 1: ETA 2 min</span>
                                </span>
                                <span className="flex items-center gap-1 text-xs" style={{ color: C.textBody }}>
                                    <Users className="w-3.5 h-3.5" style={{ color: C.humanGreen }} />
                                    Human janitor coverage zones
                                    <span className="ml-1" style={{ color: C.textLight }}>Zone A: {staffStats.members} Staff</span>
                                </span>
                            </div> */}

                            {/* Restroom Carousel */}
                            <div className="relative overflow-hidden rounded-xl flex flex-col gap-4 p-4" style={{ minHeight: "710px", border: `1px solid ${C.border}`, backgroundColor: "#fafafa" }}>
                                {(() => {
                                    const zone = restroomZones[currentRestroomIndex];
                                    const currentZones = restroomLiveZones.filter(z => zone.type === "Special" ? true : z.type === zone.type);
                                    const cleanedCount = currentZones.filter(z => z.status === "cleaned").length;
                                    const activeCount = currentZones.filter(z => z.status === "cleaning").length;
                                    const staffCount = currentZones.filter(z => z.assignedTo === "human").length + currentZones.filter(z => z.assignedTo === "robot").length;

                                    return (
                                        <div className="space-y-4">
                                            {/* Unit header */}
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1.5">
                                                        <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest" style={{ backgroundColor: C.sectionBg, color: C.textMuted, border: `1px solid ${C.border}` }}>
                                                            Floor {zone.floor}
                                                        </span>
                                                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest text-white ${zone.type === "Male" ? "bg-blue-600" : zone.type === "Female" ? "bg-pink-600" : "bg-indigo-600"}`}>
                                                            {zone.type} UNIT
                                                        </span>
                                                    </div>
                                                    <h3 className="text-lg font-bold tracking-tight" style={{ color: C.textPrimary }}>{zone.name}</h3>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                                        <div>
                                                            <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Air Quality</p>
                                                            <p className="text-base font-bold" style={{ color: C.textPrimary }}>{zone.airQuality}%</p>
                                                        </div>
                                                        <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#eff6ff" }}>
                                                            <Wind className="w-4 h-4 text-blue-500" />
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                                        <div>
                                                            <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Cleaned</p>
                                                            <p className="text-base font-bold" style={{ color: C.textPrimary }}>{cleanedCount}/{currentZones.length}</p>
                                                        </div>
                                                        <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#eff6ff" }}>
                                                            <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>


                                            {/* Legend pill */}
                                            <div className="flex flex-wrap items-center justify-center gap-5 py-2 px-4 rounded-full" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                                                    <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>Cleaned</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                                                    <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>In Progress</span>
                                                </div>
                                                <div className="w-px h-4" style={{ backgroundColor: C.border }} />
                                                <div className="flex items-center gap-1.5">
                                                    <Bot className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                                    <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textBody }}>B-02 Cleaning</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Users className="w-3.5 h-3.5" style={{ color: C.humanGreen }} />
                                                    <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textBody }}>S-01 Cleaning</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}

                                {/* Map slide area */}
                                <div className="relative flex-1 rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}`, minHeight: "400px" }}>
                                    <div className="absolute inset-0 flex transition-transform duration-1000" style={{ transform: `translateX(-${currentRestroomIndex * 100}%)` }}>
                                        {restroomZones.map((zone) => (
                                            <div key={zone.id} className="min-w-full h-full">
                                                <RestroomOverlay
                                                    zones={restroomLiveZones.filter(z => zone.type === "Special" ? true : z.type === zone.type)}
                                                    robotRoute={restroomRobotRoute}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    {/* Nav arrows */}
                                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none z-40">
                                        <button onClick={(e) => { e.stopPropagation(); prevRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                            <ChevronLeft className="w-5 h-5" style={{ color: C.textBody }} />
                                        </button>
                                        <button onClick={(e) => { e.stopPropagation(); nextRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                            <ChevronRight className="w-5 h-5" style={{ color: C.textBody }} />
                                        </button>
                                    </div>
                                </div>

                                {/* Dot indicators */}
                                <div className="flex justify-center gap-2">
                                    {restroomZones.map((_, i) => (
                                        <button key={i} onClick={(e) => { e.stopPropagation(); setCurrentRestroomIndex(i); }} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentRestroomIndex ? "w-8" : "w-2.5 hover:opacity-70"}`} style={{ backgroundColor: i === currentRestroomIndex ? C.blue : "#d1d5db" }} />
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ── HEAT MODE ── */}
                    {mapMode === "heat" && (
                        <div className="relative overflow-hidden rounded-xl flex flex-col gap-4 p-4" style={{ minHeight: "710px", border: `1px solid ${C.border}`, backgroundColor: "#fafafa" }}>
                            {(() => {
                                const zone = restroomZones[currentRestroomIndex];
                                return (
                                    <div className="space-y-3">
                                        {/* Zone header */}
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1.5">
                                                    <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest" style={{ backgroundColor: C.sectionBg, color: C.textMuted, border: `1px solid ${C.border}` }}>
                                                        Floor {zone.floor}
                                                    </span>
                                                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest text-white ${zone.type === "Male" ? "bg-blue-600" : zone.type === "Female" ? "bg-pink-600" : "bg-indigo-600"}`}>
                                                        {zone.type} UNIT
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-bold tracking-tight" style={{ color: C.textPrimary }}>Heatmap — {zone.name}</h3>
                                            </div>
                                        </div>

                                        {/* Severity legend strip */}
                                        <div className="flex flex-wrap items-center gap-5 py-2 px-4 rounded-xl" style={{ backgroundColor: "#fff5f5", border: "1px solid #fecaca" }}>
                                            {[
                                                { dot: "#dc2626", label: "Critical incidents" },
                                                { dot: "#ea580c", label: "High traffic alerts" },
                                                { dot: "#fbbf24", label: "SLA risk zones" },
                                            ].map(({ dot, label }) => (
                                                <span key={label} className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: C.textBody }}>
                                                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: dot }} />
                                                    {label}
                                                </span>
                                            ))}
                                            <div className="ml-auto flex items-center gap-2">
                                                <div className="w-16 h-2 rounded-full" style={{ background: "linear-gradient(to right, rgba(253,186,116,0.3), #dc2626)" }} />
                                                <span className="text-[9px] font-semibold" style={{ color: C.textMuted }}>Low → High</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Map slide area with heat overlay */}
                            <div className="relative flex-1 rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}`, minHeight: "400px" }}>
                                <div className="absolute inset-0 flex transition-transform duration-1000" style={{ transform: `translateX(-${currentRestroomIndex * 100}%)` }}>
                                    {restroomZones.map((zone) => (
                                        <div key={zone.id} className="min-w-full h-full relative">
                                            <RestroomOverlay
                                                zones={restroomLiveZones.filter(z => zone.type === "Special" ? true : z.type === zone.type)}
                                                robotRoute={restroomRobotRoute}
                                                heatmapMode={true}
                                            />
                                            {/* Heat glow overlay */}
                                            <svg
                                                className="absolute inset-0 w-full h-full pointer-events-none z-30"
                                                viewBox="0 0 100 100"
                                                preserveAspectRatio="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <defs>
                                                    <radialGradient id={`hCrit-${zone.id}`} cx="50%" cy="50%" r="50%">
                                                        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.75" />
                                                        <stop offset="55%" stopColor="#ef4444" stopOpacity="0.30" />
                                                        <stop offset="100%" stopColor="#fca5a5" stopOpacity="0" />
                                                    </radialGradient>
                                                    <radialGradient id={`hHigh-${zone.id}`} cx="50%" cy="50%" r="50%">
                                                        <stop offset="0%" stopColor="#ea580c" stopOpacity="0.65" />
                                                        <stop offset="55%" stopColor="#fb923c" stopOpacity="0.25" />
                                                        <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
                                                    </radialGradient>
                                                    <radialGradient id={`hMed-${zone.id}`} cx="50%" cy="50%" r="50%">
                                                        <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
                                                        <stop offset="50%" stopColor="#fde68a" stopOpacity="0.20" />
                                                        <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
                                                    </radialGradient>
                                                </defs>

                                                {/* Heat glows */}
                                                <ellipse cx="18" cy="38" rx="14" ry="10" fill={`url(#hCrit-${zone.id})`} />
                                                <ellipse cx="38" cy="55" rx="13" ry="9" fill={`url(#hCrit-${zone.id})`} />
                                                <ellipse cx="55" cy="35" rx="12" ry="9" fill={`url(#hHigh-${zone.id})`} />
                                                <ellipse cx="72" cy="60" rx="11" ry="8" fill={`url(#hHigh-${zone.id})`} />
                                                <ellipse cx="85" cy="30" rx="10" ry="8" fill={`url(#hCrit-${zone.id})`} />
                                                <ellipse cx="48" cy="72" rx="13" ry="9" fill={`url(#hMed-${zone.id})`} />
                                                <ellipse cx="28" cy="70" rx="10" ry="7" fill={`url(#hMed-${zone.id})`} />

                                                {/* Trend arrows */}
                                                <text x="10" y="30" fontSize="4.5" fontWeight="bold" fill="#dc2626" opacity="0.9">↗</text>
                                                <text x="31" y="48" fontSize="4.5" fontWeight="bold" fill="#dc2626" opacity="0.9">↗</text>
                                                <text x="78" y="54" fontSize="4.5" fontWeight="bold" fill="#ea580c" opacity="0.9">↗</text>

                                                {/* SLA risk zones — dashed red boxes */}
                                                <rect x="28" y="60" width="22" height="16" rx="1.5"
                                                    fill="rgba(220,38,38,0.06)" stroke="#dc2626" strokeWidth="0.6" strokeDasharray="2.5 1.5" />
                                                <text x="39" y="70" fontSize="5" textAnchor="middle" fill="#dc2626">⚠</text>

                                                <rect x="65" y="60" width="20" height="16" rx="1.5"
                                                    fill="rgba(234,88,12,0.06)" stroke="#ea580c" strokeWidth="0.6" strokeDasharray="2.5 1.5" />
                                                <text x="75" y="70" fontSize="5" textAnchor="middle" fill="#ea580c">⚠</text>

                                                <rect x="76" y="18" width="20" height="18" rx="1.5"
                                                    fill="rgba(251,191,36,0.06)" stroke="#fbbf24" strokeWidth="0.5" strokeDasharray="2.5 1.5" />
                                            </svg>
                                        </div>
                                    ))}
                                </div>
                                {/* Nav arrows */}
                                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none z-40">
                                    <button onClick={(e) => { e.stopPropagation(); prevRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                        <ChevronLeft className="w-5 h-5" style={{ color: C.textBody }} />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); nextRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                        <ChevronRight className="w-5 h-5" style={{ color: C.textBody }} />
                                    </button>
                                </div>
                            </div>

                            {/* Dot indicators */}
                            <div className="flex justify-center gap-2">
                                {restroomZones.map((_, i) => (
                                    <button key={i} onClick={(e) => { e.stopPropagation(); setCurrentRestroomIndex(i); }} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentRestroomIndex ? "w-8" : "w-2.5 hover:opacity-70"}`} style={{ backgroundColor: i === currentRestroomIndex ? "#ea580c" : "#d1d5db" }} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT: Sidebar */}
                <div className="w-[280px] flex-shrink-0 space-y-4">


                    {/* Active Alerts Feed */}
                    <div className="bg-white rounded-xl p-4" style={{ border: `1px solid ${C.border}` }}>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold flex items-center gap-1.5" style={{ color: C.textPrimary }}>
                                <Bell className="w-3.5 h-3.5" style={{ color: C.textMuted }} />
                                Active Alerts Feed
                            </h3>
                            {activeAlerts.length > 0 && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: C.red, backgroundColor: C.redBg, border: `1px solid #fecaca` }}>
                                    {activeAlerts.length}
                                </span>
                            )}
                        </div>

                        {/* Static typed alerts from screenshot */}
                        <div className="space-y-2 mb-3">
                            {alertFeedItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.id} className="flex items-start gap-2 px-2.5 py-2 rounded-lg" style={{ border: `1px solid ${item.color}25`, backgroundColor: `${item.color}08` }}>
                                        <div className="p-1 rounded-md flex-shrink-0 mt-0.5" style={{ backgroundColor: `${item.color}18` }}>
                                            <Icon className="w-3 h-3" style={{ color: item.color }} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-bold" style={{ color: item.color }}>{item.type}</p>
                                            <p className="text-[9px] mt-0.5" style={{ color: C.textMuted }}>{item.detail}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {/* Divider label */}
                        <div className="flex items-center gap-2 my-1">
                            <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                            <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Live Alerts</span>
                            <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                        </div>

                        {/* Live scrollable alerts */}
                        <div className="space-y-1.5 pr-1" style={{ maxHeight: "280px", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: `${C.border} transparent` }}>
                            {alerts.map((alert) => {
                                const color = severityColor[alert.severity] || C.textMuted;
                                return (
                                    <div
                                        key={alert.id}
                                        className={`flex items-center gap-2 px-2.5 py-2 rounded-lg transition-all duration-200 ${alert.ack ? "opacity-30" : "hover:bg-gray-50"}`}
                                        style={{ border: `1px solid ${alert.ack ? C.border : color + "25"}` }}
                                    >
                                        <div className="p-1 rounded flex-shrink-0" style={{ backgroundColor: color + "12" }}>
                                            <alert.icon className="w-3 h-3" style={{ color }} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-[10px] font-semibold truncate ${alert.ack ? "line-through" : ""}`} style={{ color: alert.ack ? C.textLight : C.textPrimary }}>{alert.title}</p>
                                            <p className="text-[8px]" style={{ color: C.textLight }}>{alert.time}</p>
                                        </div>
                                        {!alert.ack && (
                                            <button
                                                onClick={() => ackAlert(alert.id)}
                                                className="text-[8px] font-bold px-1.5 py-0.5 rounded border transition-colors hover:opacity-80"
                                                style={{ color: C.humanGreen, borderColor: C.humanGreen + "50", backgroundColor: C.greenBg }}
                                            >
                                                ACK
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>


                </div>
            </div >

            {/* ── Workforce Modal ── */}
            {
                showWorkforce && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
                        onClick={() => setShowWorkforce(false)}
                    >
                        <div
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
                            style={{ animation: "fadeInUp 0.25s ease", border: `1px solid ${C.border}` }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal header */}
                            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                        <Zap className="w-4 h-4" style={{ color: C.blue }} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>Active Workers</h3>
                                        <p className="text-[9px]" style={{ color: C.textLight }}>{robots.length + staff.length} workers on shift</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowWorkforce(false)}
                                    className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 font-bold text-sm"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Robots section */}
                            <div className="px-5 pt-4 pb-2">
                                <div className="flex items-center gap-1.5 mb-2">
                                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.blue }} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.blue }}>Robots ({robots.length})</span>
                                </div>
                                <div className="space-y-1.5">
                                    {robots.map((r) => {
                                        const taskColor = r.task === "Cleaning" ? C.humanGreen : r.task === "En route" ? C.blue : C.textLight;
                                        return (
                                            <div key={r.id} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-gray-50 transition-colors" style={{ border: `1px solid ${C.border}` }}>
                                                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold" style={{ backgroundColor: C.blue }}>
                                                    <Bot className="w-4 h-4" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-semibold" style={{ color: C.textPrimary }}>{r.id}</p>
                                                    <p className="text-[9px]" style={{ color: C.textLight }}>Battery: {r.battery}% · {r.currentRoom}</p>
                                                </div>
                                                <span className="text-[9px] font-bold px-2 py-1 rounded-lg" style={{ color: taskColor, backgroundColor: taskColor + "15", border: `1px solid ${taskColor}30` }}>
                                                    {r.task}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Staff section */}
                            <div className="px-5 pt-3 pb-5">
                                <div className="flex items-center gap-1.5 mb-2">
                                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.humanGreen }} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.humanGreen }}>Staff ({staff.length})</span>
                                </div>
                                <div className="space-y-1.5">
                                    {staff.map((s, idx) => {
                                        const taskColor = s.task === "Cleaning" ? C.humanGreen : s.task === "Inspecting" ? C.blue : C.textMuted;
                                        return (
                                            <div key={s.id} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-gray-50 transition-colors" style={{ border: `1px solid ${C.border}` }}>
                                                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold" style={{ backgroundColor: C.humanGreen }}>
                                                    <Users className="w-4 h-4" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-semibold" style={{ color: C.textPrimary }}>{s.id}</p>
                                                    <p className="text-[9px]" style={{ color: C.textLight }}>Staff ID: S-0{idx + 1} · {s.currentRoom ?? "Lobby"}</p>
                                                </div>
                                                <span className="text-[9px] font-bold px-2 py-1 rounded-lg" style={{ color: taskColor, backgroundColor: taskColor + "15", border: `1px solid ${taskColor}30` }}>
                                                    {s.task}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <style>{`
                        @keyframes fadeInUp {
                            from { opacity: 0; transform: translateY(16px); }
                            to   { opacity: 1; transform: translateY(0); }
                        }
                    `}</style>
                    </div>
                )
            }
        </div >
    );
}
