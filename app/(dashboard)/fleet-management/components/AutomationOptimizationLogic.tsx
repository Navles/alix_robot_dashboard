"use client";

import React, { useState, useEffect } from "react";
import {
    Zap,
    Route,
    ListChecks,
    Target,
    RotateCcw,
    Clock,
    AlertTriangle,
    Play,
    Pause,
    RefreshCw,
    ChevronRight,
    CheckCircle2,
} from "lucide-react";

/* ─── CYCLE NODE CARD (SIMPLIFIED ANIMATION) ─── */
function CycleNode({
    title,
    items,
    icon: Icon,
    isActive,
    onClick,
    color,
    isRunning,
}: {
    title: string;
    items: string[];
    icon: React.ElementType;
    isActive: boolean;
    onClick: () => void;
    color: string;
    isRunning: boolean;
}) {
    return (
        <div className="cursor-pointer" onClick={onClick}>
            <div
                className="relative bg-white rounded-xl p-4 shadow-sm border-2 transition-all duration-500 w-56"
                style={{
                    borderColor: isActive ? color : "#e5e7eb",
                    boxShadow: isActive && isRunning ? `0 0 12px ${color}25` : isActive ? `0 0 8px ${color}15` : "0 1px 3px rgba(0,0,0,0.05)",
                }}
            >
                <div className="flex items-center gap-2 mb-2">
                    <div
                        className="p-1.5 rounded-lg transition-all duration-300"
                        style={{ backgroundColor: isActive ? `${color}15` : "#fef3e2" }}
                    >
                        <Icon className="w-4 h-4" style={{ color: isActive ? color : "#e8870e" }} />
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 flex-1">{title}</h4>
                    {/* Subtle active dot — only when running */}
                    {isActive && isRunning && (
                        <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: color, animation: "softPulse 2s ease-in-out infinite" }}
                        />
                    )}
                    {isActive && !isRunning && (
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                    )}
                </div>
                <ul className="space-y-1">
                    {items.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: isActive ? color : "#e8870e" }} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/* ─── SIMULATION LOG ─── */
function SimulationLog({ events }: { events: string[] }) {
    return (
        <div className="bg-gray-900 rounded-xl p-4 max-h-40 overflow-y-auto">
            <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-mono text-green-400">Planner Event Log</span>
            </div>
            {events.map((event, idx) => (
                <div key={idx} className="text-[11px] font-mono text-gray-400 py-0.5 border-b border-gray-800 last:border-0 flex items-start gap-2">
                    <span className="text-gray-600 flex-shrink-0">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{event}</span>
                </div>
            ))}
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function AutomationOptimizationLogic() {
    const [activeNode, setActiveNode] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [cycleCount, setCycleCount] = useState(0);
    const [events, setEvents] = useState<string[]>([
        "System initialized — Rolling Horizon Planner ready",
        "Click Resume Simulation to start...",
    ]);

    const nodes = [
        {
            title: "Event Triggers",
            items: ["New spill detected", "Robot fault or low battery", "Janitor break or shift change"],
            icon: Zap,
            color: "#dc2626",
        },
        {
            title: "Route Computation",
            items: ["Travel time + cleaning duration", "Battery and capacity constraints", "SLA deadline prioritization"],
            icon: Route,
            color: "#2563eb",
        },
        {
            title: "Task Assignment",
            items: ["ALIX: robot-eligible bundles", "Humans: refills + exceptions", "Bundling and zoning logic"],
            icon: ListChecks,
            color: "#16a34a",
        },
        {
            title: "Optimization Goals",
            items: ["Minimize SLA breaches", "Reduce travel time", "Balance workload utilization"],
            icon: Target,
            color: "#7c3aed",
        },
    ];

    const eventMessages = [
        "Spill detected in Zone B — triggering route computation",
        "Robot 3: battery at 22% — rerouting to charge station",
        "Janitor shift change — reassigning Zone A tasks",
        "Route optimized: Robot 1 → Restroom C (ETA 3 min)",
        "Task bundle created: 4 toilets + 2 sinks for Robot 2",
        "SLA target met for Floor 2 — all rooms serviced",
        "Robot 5 maintenance alert — removing from active pool",
        "Workload rebalanced — 3 tasks moved to janitor queue",
        "Peak hour detected — increasing dispatch frequency",
        "Optimization cycle complete — 98.2% SLA compliance",
    ];

    useEffect(() => {
        if (!isRunning) return;
        const interval = setInterval(() => {
            setActiveNode((prev) => {
                const next = (prev + 1) % 4;
                if (next === 0) setCycleCount((c) => c + 1);
                return next;
            });
            setEvents((prev) => {
                const msg = eventMessages[Math.floor(Math.random() * eventMessages.length)];
                const newEvents = [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`];
                return newEvents.slice(-8);
            });
        }, 3000);
        return () => clearInterval(interval);
    }, [isRunning]);

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Automation and Optimization Logic
                </h2>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
                <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                        backgroundColor: isRunning ? "#fee2e2" : "#dcfce7",
                        color: isRunning ? "#dc2626" : "#16a34a",
                    }}
                >
                    {isRunning ? (
                        <><Pause className="w-4 h-4" /> Pause Simulation</>
                    ) : (
                        <><Play className="w-4 h-4" /> Resume Simulation</>
                    )}
                </button>
                <button
                    onClick={() => { setCycleCount(0); setActiveNode(0); setIsRunning(false); setEvents(["System reset — Rolling Horizon Planner restarted"]); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                    <RefreshCw className="w-4 h-4" /> Reset
                </button>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-sm">
                    <RotateCcw className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-gray-700">
                        Cycles: <span style={{ color: "#e8870e" }}>{cycleCount}</span>
                    </span>
                </div>
            </div>

            {/* Cycle Diagram */}
            <div className="flex flex-col items-center gap-6">
                {/* Row 1: Event Triggers */}
                <CycleNode
                    title={nodes[0].title}
                    items={nodes[0].items}
                    icon={nodes[0].icon}
                    isActive={activeNode === 0}
                    onClick={() => { setActiveNode(0); setIsRunning(false); }}
                    color={nodes[0].color}
                    isRunning={isRunning}
                />

                {/* Row 2: Optimization Goals — Center Hub — Route Computation */}
                <div className="flex items-center justify-center gap-8 w-full max-w-3xl">
                    <CycleNode
                        title={nodes[3].title}
                        items={nodes[3].items}
                        icon={nodes[3].icon}
                        isActive={activeNode === 3}
                        onClick={() => { setActiveNode(3); setIsRunning(false); }}
                        color={nodes[3].color}
                        isRunning={isRunning}
                    />

                    {/* Center Hub */}
                    <div className="relative flex-shrink-0">
                        <svg
                            width="160"
                            height="160"
                            viewBox="0 0 160 160"
                            className="absolute inset-0"
                            style={{ animation: isRunning ? "spin 12s linear infinite" : "none" }}
                        >
                            <circle cx="80" cy="80" r="70" fill="none" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="8 5" />
                            {[0, 90, 180, 270].map((angle, i) => (
                                <g key={i} transform={`rotate(${angle} 80 80)`}>
                                    <polygon
                                        points="80,8 76,18 84,18"
                                        fill={activeNode === i ? nodes[i].color : "#d1d5db"}
                                        opacity={activeNode === i ? 1 : 0.4}
                                    />
                                </g>
                            ))}
                        </svg>

                        <div
                            className="w-40 h-40 rounded-full flex flex-col items-center justify-center text-center shadow-lg transition-all duration-500"
                            style={{
                                background: "linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)",
                                boxShadow: isRunning ? `0 0 20px ${nodes[activeNode].color}20` : "0 4px 12px rgba(0,0,0,0.1)",
                            }}
                        >
                            <p className="text-sm font-black italic leading-tight" style={{ color: "#1a5c2e" }}>Rolling</p>
                            <p className="text-sm font-black italic leading-tight" style={{ color: "#1a5c2e" }}>Horizon</p>
                            <p className="text-sm font-black italic leading-tight" style={{ color: "#1a5c2e" }}>Planner</p>
                            {isRunning && (
                                <div className="mt-1.5">
                                    <RefreshCw className="w-4 h-4 animate-spin" style={{ color: nodes[activeNode].color, animationDuration: "2s" }} />
                                </div>
                            )}
                        </div>
                    </div>

                    <CycleNode
                        title={nodes[1].title}
                        items={nodes[1].items}
                        icon={nodes[1].icon}
                        isActive={activeNode === 1}
                        onClick={() => { setActiveNode(1); setIsRunning(false); }}
                        color={nodes[1].color}
                        isRunning={isRunning}
                    />
                </div>

                {/* Row 3: Task Assignment */}
                <CycleNode
                    title={nodes[2].title}
                    items={nodes[2].items}
                    icon={nodes[2].icon}
                    isActive={activeNode === 2}
                    onClick={() => { setActiveNode(2); setIsRunning(false); }}
                    color={nodes[2].color}
                    isRunning={isRunning}
                />
            </div>

            <p className="text-center text-sm text-gray-500 italic">
                Recomputes every 2-5 minutes or when events occur
            </p>

            <SimulationLog events={events} />

            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Active Robots", value: "8/10", icon: CheckCircle2, color: "#16a34a" },
                    { label: "Pending Tasks", value: "12", icon: Clock, color: "#e8870e" },
                    { label: "SLA Compliance", value: "98.2%", icon: Target, color: "#2563eb" },
                    { label: "Alerts", value: "2", icon: AlertTriangle, color: "#dc2626" },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 flex items-center gap-3 transition-all duration-300 hover:shadow-md" style={{ border: "1px solid #e5e7eb" }}>
                        <div className="p-2 rounded-lg" style={{ backgroundColor: `${stat.color}15` }}>
                            <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                        </div>
                        <div>
                            <p className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                            <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        @keyframes softPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
