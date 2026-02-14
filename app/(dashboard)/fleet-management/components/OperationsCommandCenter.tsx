"use client";

import React, { useState, useEffect } from "react";
import {
    ShieldCheck,
    Map,
    CheckCircle2,
    AlertTriangle,
    Bot,
    Users,
    CircleAlert,
    Droplets,
    Eye,
    EyeOff,
    X,
    Clock,
    Sparkles,
    Trash2,
    Wind,
    ThermometerSun,
    TrendingUp,
    ArrowRight,
    MapPin,
    Timer,
} from "lucide-react";

/* ─── LIVE TIMER ─── */
function LiveTimer() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const t = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(t);
    }, []);
    return (
        <span className="text-xs font-mono text-gray-500">
            {time.toLocaleTimeString()}
        </span>
    );
}

/* ─── ANIMATED PERCENTAGE ─── */
function AnimatedPercent({ target }: { target: number }) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        let current = 0;
        const step = target / 40;
        const t = setInterval(() => {
            current += step;
            if (current >= target) { setVal(target); clearInterval(t); }
            else setVal(Math.round(current));
        }, 30);
        return () => clearInterval(t);
    }, [target]);
    return <span className="text-xl font-bold" style={{ color: "#16a34a" }}>{val}%</span>;
}

/* ─── DETAIL MODAL (NO SCROLL — FITS PERFECTLY) ─── */
function DetailModal({
    show,
    onClose,
    title,
    children,
}: {
    show: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}) {
    if (!show) return null;
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            onClick={onClose}
            style={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(6px)" }}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-xl"
                onClick={(e) => e.stopPropagation()}
                style={{ animation: "modalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)" }}
            >
                {/* Gradient header */}
                <div
                    className="flex items-center justify-between px-6 py-4 rounded-t-2xl"
                    style={{ background: "linear-gradient(135deg, #1a5c2e 0%, #2d8a4e 100%)" }}
                >
                    <h3 className="text-base font-bold text-white">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-lg hover:bg-white/20 transition-colors"
                    >
                        <X className="w-4 h-4 text-white" />
                    </button>
                </div>
                <div className="p-5 overflow-y-auto modal-scroll" style={{ maxHeight: "calc(80vh - 56px)" }}>{children}</div>
            </div>
            <style jsx>{`
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(12px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .modal-scroll::-webkit-scrollbar { display: none; }
        .modal-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
        </div>
    );
}

/* ─── SLA MONITORING MODAL CONTENT (COMPACT) ─── */
function SLAMonitoringDetail() {
    const restrooms = [
        { name: "Floor 1 — Lobby", status: "clean", lastCleaned: "10:15 AM", nextDue: "11:15 AM", score: 92 },
        { name: "Floor 1 — Staff", status: "clean", lastCleaned: "10:30 AM", nextDue: "11:30 AM", score: 88 },
        { name: "Floor 2 — North", status: "attention", lastCleaned: "9:45 AM", nextDue: "10:45 AM", score: 65 },
        { name: "Floor 2 — South", status: "clean", lastCleaned: "10:00 AM", nextDue: "11:00 AM", score: 90 },
        { name: "Floor 3 — VIP", status: "clean", lastCleaned: "10:20 AM", nextDue: "11:20 AM", score: 95 },
        { name: "Floor 3 — General", status: "urgent", lastCleaned: "8:30 AM", nextDue: "9:30 AM", score: 32 },
        { name: "Basement — Service", status: "clean", lastCleaned: "10:10 AM", nextDue: "11:10 AM", score: 87 },
    ];

    const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
        clean: { label: "Clean", color: "#16a34a", bg: "#dcfce7" },
        attention: { label: "Attention", color: "#e8870e", bg: "#fef3e2" },
        urgent: { label: "Overdue", color: "#dc2626", bg: "#fee2e2" },
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[11px] font-medium text-green-700">Live monitoring — updates every 30s</span>
            </div>

            <div className="space-y-1.5">
                {restrooms.map((room, idx) => {
                    const cfg = statusConfig[room.status];
                    return (
                        <div key={idx} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.color }} />
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-gray-900 truncate">{room.name}</p>
                                <p className="text-[9px] text-gray-400">{room.lastCleaned} → {room.nextDue}</p>
                            </div>
                            <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                                <div className="h-full rounded-full" style={{ width: `${room.score}%`, backgroundColor: cfg.color, transition: "width 0.8s ease" }} />
                            </div>
                            <span className="text-[10px] font-bold w-7 text-right" style={{ color: cfg.color }}>{room.score}%</span>
                            <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: cfg.bg, color: cfg.color }}>
                                {cfg.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ─── SLA PERCENTAGE DETAIL CONTENT (COMPACT) ─── */
function SLAPercentageDetail({ slaPercent }: { slaPercent: number }) {
    const zones = [
        { zone: "Zone A — Lobby", total: 4, withinSLA: 4, score: 100 },
        { zone: "Zone B — Floors 1-2", total: 6, withinSLA: 5, score: 83 },
        { zone: "Zone C — Floors 3-4", total: 5, withinSLA: 5, score: 100 },
        { zone: "Zone D — VIP", total: 3, withinSLA: 3, score: 100 },
        { zone: "Zone E — Cafeteria", total: 4, withinSLA: 3, score: 75 },
        { zone: "Zone F — Basement", total: 2, withinSLA: 2, score: 100 },
    ];

    return (
        <div className="space-y-3">
            {/* Overall Score — compact */}
            <div className="flex items-center gap-4 p-3 rounded-xl" style={{ backgroundColor: "#dcfce7" }}>
                <p className="text-3xl font-black" style={{ color: "#16a34a" }}>{slaPercent}%</p>
                <div>
                    <p className="text-xs text-green-700 font-medium">of all restrooms within SLA target</p>
                    <div className="flex items-center gap-1 mt-0.5">
                        <TrendingUp className="w-3 h-3 text-green-600" />
                        <span className="text-[10px] text-green-600 font-semibold">+2.3% from last hour</span>
                    </div>
                </div>
            </div>

            {/* Zone breakdown */}
            <div className="space-y-1.5">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase">Zone Breakdown</h4>
                {zones.map((z, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gray-50">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-800 truncate">{z.zone}</p>
                            <p className="text-[9px] text-gray-400">{z.withinSLA}/{z.total} within SLA</p>
                        </div>
                        <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                            <div className="h-full rounded-full" style={{ width: `${z.score}%`, backgroundColor: z.score === 100 ? "#16a34a" : z.score >= 80 ? "#e8870e" : "#dc2626", transition: "width 0.8s ease" }} />
                        </div>
                        <span className="text-[10px] font-bold w-8 text-right" style={{ color: z.score === 100 ? "#16a34a" : z.score >= 80 ? "#e8870e" : "#dc2626" }}>{z.score}%</span>
                    </div>
                ))}
            </div>

            {/* SLA Targets — inline */}
            <div className="grid grid-cols-4 gap-2">
                {[
                    { label: "Max gap", value: "60m" },
                    { label: "Daily cycles", value: "6/room" },
                    { label: "Response", value: "≤10m" },
                    { label: "Quality", value: "≥85%" },
                ].map((t, i) => (
                    <div key={i} className="text-center p-2 rounded-lg bg-blue-50">
                        <p className="text-xs font-bold text-blue-800">{t.value}</p>
                        <p className="text-[8px] text-blue-500 mt-0.5">{t.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── BREACH ALERTS DETAIL (CLEANING FOCUSED — COMPACT) ─── */
function BreachAlertsDetail({ alertCount }: { alertCount: number }) {
    const cleaningAlerts = [
        { id: 1, title: "Floor 3 General — Cleaning Overdue", detail: "SLA expired 1h 15m ago. Score: 32%.", severity: "critical" as const, location: "Floor 3, Zone C", timeAgo: "1h 15m overdue", type: "Overdue" },
        { id: 2, title: "Floor 2 North — Approaching Breach", detail: "Due at 10:45 AM. 12 min left, unassigned.", severity: "warning" as const, location: "Floor 2, Zone B", timeAgo: "12 min left", type: "Breach" },
        { id: 3, title: "Lobby — Spillage Unaddressed", detail: "Spill at 10:15 AM, stall 2. 28 min unresolved.", severity: "critical" as const, location: "Floor 1, Lobby", timeAgo: "28 min", type: "Incident" },
        { id: 4, title: "Cafeteria — Low Soap", detail: "Soap at 8%. Refill before 11 AM peak.", severity: "info" as const, location: "Ground Floor", timeAgo: "Supply", type: "Supply" },
        { id: 5, title: "Floor 2 South — High Traffic", detail: "Traffic 2.5× normal. Extra cycle at 10:50 AM.", severity: "info" as const, location: "Floor 2, Zone B", timeAgo: "Auto", type: "Traffic" },
    ];

    const severityConfig = {
        critical: { color: "#dc2626", bg: "#fee2e2", label: "CRITICAL", icon: CircleAlert },
        warning: { color: "#e8870e", bg: "#fef3e2", label: "WARNING", icon: AlertTriangle },
        info: { color: "#2563eb", bg: "#dbeafe", label: "INFO", icon: Sparkles },
    };

    const [dismissed, setDismissed] = useState<Set<number>>(new Set());
    const [assignedAlerts, setAssignedAlerts] = useState<Set<number>>(new Set());

    const activeAlerts = cleaningAlerts.filter((a) => !dismissed.has(a.id));

    return (
        <div className="space-y-3">
            {/* Summary strip — compact */}
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: "Critical", count: activeAlerts.filter((a) => a.severity === "critical").length, color: "#dc2626", bg: "#fee2e2" },
                    { label: "Warning", count: activeAlerts.filter((a) => a.severity === "warning").length, color: "#e8870e", bg: "#fef3e2" },
                    { label: "Info", count: activeAlerts.filter((a) => a.severity === "info").length, color: "#2563eb", bg: "#dbeafe" },
                ].map((s, i) => (
                    <div key={i} className="text-center py-2 rounded-lg" style={{ backgroundColor: s.bg }}>
                        <p className="text-lg font-black" style={{ color: s.color }}>{s.count}</p>
                        <p className="text-[9px] font-medium" style={{ color: s.color }}>{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Alert list — compact cards */}
            <div className="space-y-1.5">
                {activeAlerts.map((alert) => {
                    const cfg = severityConfig[alert.severity];
                    const isAssigned = assignedAlerts.has(alert.id);

                    return (
                        <div key={alert.id} className="p-3 rounded-xl bg-gray-50 border transition-all duration-200 hover:bg-white" style={{ borderColor: cfg.color + "30" }}>
                            <div className="flex items-center gap-2.5">
                                <div className="p-1 rounded-md flex-shrink-0" style={{ backgroundColor: cfg.bg }}>
                                    <cfg.icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <p className="text-xs font-bold text-gray-900 truncate">{alert.title}</p>
                                        <span className="text-[7px] font-black px-1 py-px rounded-full text-white flex-shrink-0" style={{ backgroundColor: cfg.color }}>{cfg.label}</span>
                                    </div>
                                    <p className="text-[10px] text-gray-500 mt-0.5">{alert.detail}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                                <div className="flex items-center gap-2 text-[9px] text-gray-400">
                                    <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" />{alert.location}</span>
                                    <span className="flex items-center gap-0.5"><Timer className="w-2.5 h-2.5" />{alert.timeAgo}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {!isAssigned ? (
                                        <button onClick={() => setAssignedAlerts((p) => new Set(p).add(alert.id))} className="flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-bold text-white" style={{ backgroundColor: "#1a5c2e" }}>
                                            <ArrowRight className="w-2.5 h-2.5" /> Assign
                                        </button>
                                    ) : (
                                        <span className="flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-bold bg-green-100 text-green-700">
                                            <CheckCircle2 className="w-2.5 h-2.5" /> Assigned
                                        </span>
                                    )}
                                    <button onClick={() => setDismissed((p) => new Set(p).add(alert.id))} className="px-2 py-1 rounded-md text-[9px] font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors">
                                        Dismiss
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ─── SLA HEALTH TILES (CLICKABLE) ─── */
function SLAHealthTiles() {
    const [slaPercent, setSlaPercent] = useState(95);
    const [alertCount, setAlertCount] = useState(5);
    const [activeModal, setActiveModal] = useState<"sla" | "percent" | "breach" | null>(null);

    useEffect(() => {
        const t = setInterval(() => {
            setSlaPercent((p) => Math.min(100, Math.max(85, p + (Math.random() > 0.5 ? 1 : -1))));
            setAlertCount((c) => Math.max(0, c + (Math.random() > 0.7 ? 1 : Math.random() > 0.5 ? -1 : 0)));
        }, 5000);
        return () => clearInterval(t);
    }, []);

    const tiles = [
        {
            id: "sla" as const,
            label: "Real-time SLA monitoring",
            icon: ShieldCheck,
            color: "#e8870e",
            bgColor: "#fef3e2",
            valueEl: (
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-bold text-green-600">LIVE</span>
                </div>
            ),
        },
        {
            id: "percent" as const,
            label: "% restrooms within SLA",
            icon: CheckCircle2,
            color: "#16a34a",
            bgColor: "#dcfce7",
            valueEl: <AnimatedPercent target={slaPercent} />,
        },
        {
            id: "breach" as const,
            label: "Cleaning status alerts",
            icon: AlertTriangle,
            color: "#dc2626",
            bgColor: "#fee2e2",
            valueEl: <span className="text-xl font-bold text-red-600">{alertCount} Alerts</span>,
        },
    ];

    return (
        <>
            <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-gray-900">SLA Health Tiles</h3>
                    <LiveTimer />
                </div>
                <p className="text-[10px] text-gray-400 mb-3">Click any tile for detailed breakdown</p>
                <div className="flex flex-wrap gap-4">
                    {tiles.map((tile) => (
                        <div
                            key={tile.id}
                            onClick={() => setActiveModal(tile.id)}
                            className="flex items-center gap-3 flex-1 min-w-[140px] p-3 rounded-lg bg-white transition-all duration-300 hover:shadow-md cursor-pointer group active:scale-95"
                            style={{ border: "1px solid #f0f0f0" }}
                        >
                            <div
                                className="p-2 rounded-lg flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                                style={{ backgroundColor: tile.bgColor }}
                            >
                                <tile.icon className="w-5 h-5" style={{ color: tile.color }} />
                            </div>
                            <div>
                                {tile.valueEl}
                                <p className="text-xs text-gray-600 font-medium leading-tight">{tile.label}</p>
                            </div>
                            <ArrowRight className="w-3 h-3 text-gray-300 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Modals */}
            <DetailModal show={activeModal === "sla"} onClose={() => setActiveModal(null)} title="Real-time SLA Monitoring">
                <SLAMonitoringDetail />
            </DetailModal>
            <DetailModal show={activeModal === "percent"} onClose={() => setActiveModal(null)} title="SLA Compliance by Zone">
                <SLAPercentageDetail slaPercent={slaPercent} />
            </DetailModal>
            <DetailModal show={activeModal === "breach"} onClose={() => setActiveModal(null)} title="Cleaning Status Alerts">
                <BreachAlertsDetail alertCount={alertCount} />
            </DetailModal>
        </>
    );
}

/* ─── LIVE FACILITY MAP ─── */
function LiveFacilityMap() {
    const [showRobots, setShowRobots] = useState(true);
    const [showStaff, setShowStaff] = useState(true);

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-900">Live Facility Map</h3>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowRobots(!showRobots)}
                        className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium transition-all ${showRobots ? "bg-orange-100 text-orange-700" : "bg-gray-200 text-gray-500"
                            }`}
                    >
                        {showRobots ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} Robots
                    </button>
                    <button
                        onClick={() => setShowStaff(!showStaff)}
                        className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium transition-all ${showStaff ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"
                            }`}
                    >
                        {showStaff ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} Staff
                    </button>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: "#fef3e2" }}>
                        <Map className="w-4 h-4" style={{ color: "#e8870e" }} />
                    </div>
                    <span className="text-sm font-medium text-gray-800">Color-coded restroom status</span>
                    <div className="flex gap-1 ml-auto">
                        <span className="w-3 h-3 rounded-full bg-green-500" title="Clean" />
                        <span className="w-3 h-3 rounded-full bg-green-500" title="Clean" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500" title="Needs attention" />
                        <span className="w-3 h-3 rounded-full bg-red-500" title="Urgent" />
                    </div>
                </div>

                {showRobots && (
                    <div className="flex items-center gap-3" style={{ animation: "fadeIn 0.3s ease" }}>
                        <div className="p-2 rounded-lg" style={{ backgroundColor: "#fef3e2" }}>
                            <Bot className="w-4 h-4" style={{ color: "#e8870e" }} />
                        </div>
                        <div>
                            <span className="text-sm font-medium text-gray-800">ALIX robot positions &amp; ETA</span>
                            <p className="text-xs text-gray-500">Robot 1: ETA 2 min</p>
                        </div>
                        <div className="ml-auto flex items-center gap-1 bg-orange-50 px-2 py-1 rounded-lg">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                            <span className="text-[10px] font-medium text-orange-700">Moving</span>
                        </div>
                    </div>
                )}

                {showStaff && (
                    <div className="flex items-center gap-3" style={{ animation: "fadeIn 0.3s ease" }}>
                        <div className="p-2 rounded-lg" style={{ backgroundColor: "#fef3e2" }}>
                            <Users className="w-4 h-4" style={{ color: "#e8870e" }} />
                        </div>
                        <div>
                            <span className="text-sm font-medium text-gray-800">Human janitor coverage zones</span>
                            <p className="text-xs text-gray-500">Zone A: 3 Staff</p>
                        </div>
                        <div className="ml-auto flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            <span className="text-[10px] font-medium text-green-700">On duty</span>
                        </div>
                    </div>
                )}

                <div className="mt-3 p-4 bg-white rounded-lg border border-gray-200 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="w-12 h-0.5 bg-gray-300" />
                            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            </div>
                            <div className="w-12 h-0.5 bg-gray-300" />
                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                            </div>
                        </div>
                        {showStaff && (
                            <div className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700" style={{ backgroundColor: "#fef3e2", border: "1px solid #fde68a" }}>
                                Zone A: 3 Staff
                            </div>
                        )}
                    </div>
                    {showRobots && (
                        <div className="absolute top-2 right-24">
                            <Bot className="w-4 h-4 text-orange-500 animate-pulse" />
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}

/* ─── WORKLOAD BALANCE ─── */
function WorkloadBalance() {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-900">Workload Balance</h3>
                <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="text-xs font-medium px-2 py-1 rounded-md bg-white text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    {showDetails ? "Hide Details" : "Show Details"}
                </button>
            </div>
            <div className="flex items-end gap-6">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Bot className="w-4 h-4" style={{ color: "#e8870e" }} />
                        <span className="text-xs font-medium text-gray-600">Robots</span>
                    </div>
                    <div className="flex items-end gap-3 h-32">
                        <div className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-xs font-bold text-gray-700">800</span>
                            <div className="w-full bg-gray-200 rounded-t-md relative" style={{ height: "100%" }}>
                                <div className="absolute bottom-0 left-0 right-0 rounded-t-md transition-all duration-1000" style={{ height: `${(800 / 1500) * 100}%`, backgroundColor: "#e8870e" }} />
                            </div>
                            <span className="text-[10px] text-gray-500">Scheduled</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-xs font-bold text-gray-700">950</span>
                            <div className="w-full bg-gray-200 rounded-t-md relative" style={{ height: "100%" }}>
                                <div className="absolute bottom-0 left-0 right-0 rounded-t-md transition-all duration-1000" style={{ height: `${(950 / 1500) * 100}%`, backgroundColor: "#e8870e", opacity: 0.7 }} />
                            </div>
                            <span className="text-[10px] text-gray-500">Available</span>
                        </div>
                    </div>
                    {showDetails && (
                        <div className="mt-2 text-[10px] text-gray-500 bg-white p-2 rounded-lg">
                            <p>Utilization: <b className="text-gray-700">84.2%</b></p>
                            <p>Idle time: <b className="text-gray-700">150 mins</b></p>
                        </div>
                    )}
                </div>
                <div className="w-px h-28 bg-gray-300" />
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4" style={{ color: "#e8870e" }} />
                        <span className="text-xs font-medium text-gray-600">Humans</span>
                    </div>
                    <div className="flex items-end gap-3 h-32">
                        <div className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-xs font-bold text-gray-700">1200</span>
                            <div className="w-full bg-gray-200 rounded-t-md relative" style={{ height: "100%" }}>
                                <div className="absolute bottom-0 left-0 right-0 rounded-t-md transition-all duration-1000" style={{ height: `${(1200 / 1500) * 100}%`, backgroundColor: "#e8870e" }} />
                            </div>
                            <span className="text-[10px] text-gray-500">Scheduled</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                            <span className="text-xs font-bold text-gray-700">1500</span>
                            <div className="w-full bg-gray-200 rounded-t-md relative" style={{ height: "100%" }}>
                                <div className="absolute bottom-0 left-0 right-0 rounded-t-md transition-all duration-1000" style={{ height: "100%", backgroundColor: "#e8870e", opacity: 0.7 }} />
                            </div>
                            <span className="text-[10px] text-gray-500">Available</span>
                        </div>
                    </div>
                    {showDetails && (
                        <div className="mt-2 text-[10px] text-gray-500 bg-white p-2 rounded-lg">
                            <p>Utilization: <b className="text-gray-700">80.0%</b></p>
                            <p>Break time: <b className="text-gray-700">300 mins</b></p>
                        </div>
                    )}
                </div>
                <div className="flex flex-col gap-2 pb-8">
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    <Users className="w-5 h-5 text-gray-400" />
                </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">mins</p>
        </div>
    );
}

/* ─── ACTIVE ALERTS FEED (CLEANING FOCUSED) ─── */
function ActiveAlertsFeed() {
    const [alerts, setAlerts] = useState([
        {
            id: 1,
            title: "Spillage detected — Lobby Restroom",
            detail: "Stall 2: water spillage detected at 10:15 AM. Cleaning team notified.",
            icon: Droplets,
            color: "#dc2626",
            bgColor: "#fee2e2",
            acknowledged: false,
        },
        {
            id: 2,
            title: "Soap dispenser low — Floor 2 North",
            detail: "Soap level at 8%. Refill required before next peak window (11:00 AM).",
            icon: Wind,
            color: "#e8870e",
            bgColor: "#fef3e2",
            acknowledged: false,
        },
        {
            id: 3,
            title: "Cleaning overdue — Floor 3 General",
            detail: "Last cleaned 1h 45m ago. SLA breach in progress. Immediate attention needed.",
            icon: CircleAlert,
            color: "#dc2626",
            bgColor: "#fee2e2",
            acknowledged: false,
        },
        {
            id: 4,
            title: "Sanitary bin full — VIP Restroom",
            detail: "Bin capacity at 95%. Replacement scheduled for next cleaning cycle.",
            icon: Trash2,
            color: "#e8870e",
            bgColor: "#fef3e2",
            acknowledged: false,
        },
        {
            id: 5,
            title: "High foot traffic alert — Cafeteria",
            detail: "Visitor count 3x normal. Additional cleaning cycle auto-scheduled.",
            icon: Users,
            color: "#2563eb",
            bgColor: "#dbeafe",
            acknowledged: false,
        },
    ]);

    const acknowledgeAlert = (id: number) => {
        setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
    };

    return (
        <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-900">Cleaning Alerts Feed</h3>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-red-100 text-red-700">
                    {alerts.filter((a) => !a.acknowledged).length} active
                </span>
            </div>
            <div className="space-y-2">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className={`flex items-start gap-3 p-3 bg-white rounded-lg transition-all duration-300 ${alert.acknowledged ? "opacity-40" : "hover:shadow-md"
                            }`}
                        style={{ border: "1px solid #f0f0f0" }}
                    >
                        <div className="p-2 rounded-lg flex-shrink-0 mt-0.5" style={{ backgroundColor: alert.bgColor }}>
                            <alert.icon className="w-4 h-4" style={{ color: alert.color }} />
                        </div>
                        <div className="flex-1">
                            <p
                                className="text-sm font-semibold"
                                style={{
                                    color: alert.acknowledged ? "#9ca3af" : alert.color,
                                    textDecoration: alert.acknowledged ? "line-through" : "none",
                                }}
                            >
                                {alert.title}
                            </p>
                            <p className="text-xs text-gray-600 mt-0.5">{alert.detail}</p>
                        </div>
                        {!alert.acknowledged && (
                            <button
                                onClick={() => acknowledgeAlert(alert.id)}
                                className="text-[10px] font-medium px-2 py-1 rounded-md bg-green-50 text-green-700 hover:bg-green-100 transition-colors flex-shrink-0"
                            >
                                ACK
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function OperationsCommandCenter() {
    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Operations Overview: Command Center
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                    Click tiles for details • Toggle map layers • Acknowledge alerts
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SLAHealthTiles />
                <LiveFacilityMap />
                <WorkloadBalance />
                <ActiveAlertsFeed />
            </div>
        </div>
    );
}
