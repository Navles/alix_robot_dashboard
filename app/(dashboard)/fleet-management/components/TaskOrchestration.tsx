"use client";

import React, { useState } from "react";
import {
    Bot,
    Users,
    ChevronRight,
    ChevronDown,
    X,
    Zap,
    ArrowLeftRight,
    Star,
    Clock,
    MapPin,
    Play,
    UserCheck,
    Wrench,
    CheckCircle2,
    AlertTriangle,
} from "lucide-react";

/* ─── TASK DETAIL DATA ─── */
const taskDetails: Record<string, {
    duration: string;
    frequency: string;
    assignee: string;
    zone: string;
    status: "active" | "queued" | "completed";
    description: string;
    equipment?: string;
}> = {
    "Clean sink & washbasin": {
        duration: "8 min", frequency: "Every 2 hours", assignee: "Robot ALIX-01",
        zone: "Zone A — Lobby", status: "active",
        description: "Automated scrubbing and rinsing of all washbasins and sinks using water spray and UV sanitization.",
        equipment: "Water nozzle, UV module",
    },
    "Toilet bowl cleaning": {
        duration: "12 min", frequency: "Every 3 hours", assignee: "Robot ALIX-02",
        zone: "Zone B — Floor 1", status: "queued",
        description: "Deep clean of toilet bowls including rim, inner bowl, and surrounding area with disinfectant spray.",
        equipment: "Brush unit, chemical dispenser",
    },
    "Urinals cleaning": {
        duration: "6 min", frequency: "Every 2 hours", assignee: "Robot ALIX-01",
        zone: "Zone A — Lobby", status: "completed",
        description: "Surface cleaning of urinals including flush handles and dividers. Includes deodorizer spray.",
    },
    "Counter tops & mirror cleaning": {
        duration: "5 min", frequency: "Hourly", assignee: "Robot ALIX-03",
        zone: "Zone C — Floor 2", status: "active",
        description: "Wipe-down of counter surfaces and mirror cleaning for spotless appearance.",
    },
    "Pick up tissue paper": {
        duration: "3 min", frequency: "On demand", assignee: "Robot ALIX-01",
        zone: "All zones", status: "active",
        description: "AI-detected tissue debris on floor. Robot dispatched for pickup using vacuum attachment.",
    },
    "Clean spillage (small/medium)": {
        duration: "10 min", frequency: "On demand", assignee: "Robot ALIX-02",
        zone: "Zone B — Floor 1", status: "queued",
        description: "Water or liquid spill cleanup. Robot deploys absorbent pad followed by floor drying.",
        equipment: "Absorbent pad, dryer unit",
    },
    "Refill consumables (tissue/soap)": {
        duration: "5 min", frequency: "As needed", assignee: "Janitor — Ravi K.",
        zone: "All zones", status: "queued",
        description: "Manual refilling of soap dispensers, tissue roll replacement, and sanitizer top-up.",
    },
    "Deep clean & detailing": {
        duration: "45 min", frequency: "Daily", assignee: "Janitor — Priya S.",
        zone: "Zone A — Lobby", status: "queued",
        description: "Full deep cleaning including tile scrubbing, grout cleaning, drain inspection, and final polish.",
        equipment: "Scrub brush, cleaning solution, gloves",
    },
    "Handle large waste/biohazard": {
        duration: "20 min", frequency: "As needed", assignee: "Senior Janitor — Amit R.",
        zone: "Special dispatch", status: "queued",
        description: "Safe removal of biohazard waste following PPE protocols. Includes area sanitization after removal.",
        equipment: "PPE kit, biohazard bag, sanitizer",
    },
    "Maintenance checks & reporting": {
        duration: "15 min", frequency: "Twice daily", assignee: "Supervisor — John M.",
        zone: "All zones", status: "active",
        description: "Routine inspection of all restroom fixtures, plumbing check, and digital report submission.",
    },
    "Customer-facing touch-ups": {
        duration: "10 min", frequency: "Every hour", assignee: "Janitor — Ravi K.",
        zone: "Zone A — Lobby", status: "active",
        description: "Quick wipe-down of visible surfaces, mirror polish, and ensuring presentable appearance for visitors.",
    },
    "Pre-clean + human finish (restrooms)": {
        duration: "20 min total", frequency: "Every 4 hours", assignee: "ALIX-01 → Janitor Priya",
        zone: "Zone A — Lobby", status: "queued",
        description: "Robot performs initial floor and surface scrub, human janitor follows with detail finishing and quality check.",
    },
    "Robot scrub + human inspection": {
        duration: "15 min total", frequency: "Twice daily", assignee: "ALIX-02 → Supervisor John",
        zone: "Zone B — Floor 1", status: "active",
        description: "Robot performs thorough scrub cycle. Supervisor inspects and signs off on cleaning quality.",
    },
    "Automated alert + human escalation": {
        duration: "Variable", frequency: "On demand", assignee: "System → Senior Staff",
        zone: "All zones", status: "active",
        description: "AI sensor detects issue (spill, overflow, odor) and creates alert. If unresolved in 10 min, escalates to senior staff.",
    },
};

/* ─── TASK ITEM WITH EXPANDABLE DETAIL ─── */
function TaskItem({
    label,
    type,
    isExpanded,
    onToggle,
    difficulty,
}: {
    label: string;
    type: "robot" | "human" | "hybrid";
    isExpanded: boolean;
    onToggle: () => void;
    difficulty: 1 | 2 | 3;
}) {
    const typeColors = {
        robot: { bg: "#fef3e2", border: "#e8870e", text: "#e8870e" },
        human: { bg: "#dcfce7", border: "#16a34a", text: "#16a34a" },
        hybrid: { bg: "#ede9fe", border: "#7c3aed", text: "#7c3aed" },
    };
    const c = typeColors[type];
    const detail = taskDetails[label];

    const statusConfig = {
        active: { color: "#16a34a", bg: "#dcfce7", label: "Active" },
        queued: { color: "#e8870e", bg: "#fef3e2", label: "Queued" },
        completed: { color: "#6b7280", bg: "#f3f4f6", label: "Done" },
    };

    return (
        <div
            className="rounded-xl transition-all duration-300 overflow-hidden"
            style={{
                border: `1.5px solid ${isExpanded ? c.border : "#e5e7eb"}`,
                backgroundColor: isExpanded ? `${c.bg}` : "white",
                boxShadow: isExpanded ? `0 4px 12px ${c.border}20` : "none",
            }}
        >
            {/* Header row — always visible */}
            <div onClick={onToggle} className="flex items-center gap-3 p-3 cursor-pointer group">
                <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{ backgroundColor: c.bg }}
                >
                    {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5" style={{ color: c.text }} />
                    ) : (
                        <ChevronRight className="w-3.5 h-3.5" style={{ color: c.text }} />
                    )}
                </div>
                <span className={`text-sm flex-1 transition-colors ${isExpanded ? "font-semibold text-gray-900" : "text-gray-700 group-hover:text-gray-900"}`}>
                    {label}
                </span>
                <div className="flex gap-0.5">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <Star
                            key={i}
                            className="w-3 h-3"
                            style={{
                                color: i < difficulty ? "#e8870e" : "#e5e7eb",
                                fill: i < difficulty ? "#e8870e" : "none",
                            }}
                        />
                    ))}
                </div>
                <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase"
                    style={{ backgroundColor: c.bg, color: c.text }}
                >
                    {type}
                </span>
            </div>

            {/* Expanded detail panel */}
            {isExpanded && detail && (
                <div className="px-4 pb-4 space-y-3" style={{ animation: "slideDown 0.25s ease" }}>
                    <div className="h-px bg-gray-200" />

                    <p className="text-xs text-gray-600 leading-relaxed">{detail.description}</p>

                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            <div>
                                <p className="text-[9px] text-gray-400 uppercase font-medium">Duration</p>
                                <p className="text-xs font-bold text-gray-800">{detail.duration}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                            <Play className="w-3.5 h-3.5 text-gray-400" />
                            <div>
                                <p className="text-[9px] text-gray-400 uppercase font-medium">Frequency</p>
                                <p className="text-xs font-bold text-gray-800">{detail.frequency}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                            <UserCheck className="w-3.5 h-3.5 text-gray-400" />
                            <div>
                                <p className="text-[9px] text-gray-400 uppercase font-medium">Assigned To</p>
                                <p className="text-xs font-bold text-gray-800">{detail.assignee}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                            <MapPin className="w-3.5 h-3.5 text-gray-400" />
                            <div>
                                <p className="text-[9px] text-gray-400 uppercase font-medium">Zone</p>
                                <p className="text-xs font-bold text-gray-800">{detail.zone}</p>
                            </div>
                        </div>
                    </div>

                    {detail.equipment && (
                        <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
                            <Wrench className="w-3.5 h-3.5 text-gray-400" />
                            <div>
                                <p className="text-[9px] text-gray-400 uppercase font-medium">Equipment</p>
                                <p className="text-xs font-bold text-gray-800">{detail.equipment}</p>
                            </div>
                        </div>
                    )}

                    {/* Status + action */}
                    <div className="flex items-center justify-between">
                        <span
                            className="text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1"
                            style={{ backgroundColor: statusConfig[detail.status].bg, color: statusConfig[detail.status].color }}
                        >
                            {detail.status === "active" && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: statusConfig[detail.status].color }} />}
                            {statusConfig[detail.status].label}
                        </span>
                        <div className="flex items-center gap-2">
                            {detail.status === "queued" && (
                                <button className="text-[10px] font-bold px-3 py-1 rounded-lg text-white transition-all hover:opacity-90" style={{ backgroundColor: "#1a5c2e" }}>
                                    Start Now
                                </button>
                            )}
                            {detail.status === "active" && (
                                <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-green-100 text-green-700 transition-all hover:bg-green-200">
                                    <CheckCircle2 className="w-3 h-3 inline mr-1" /> Mark Complete
                                </button>
                            )}
                            <button className="text-[10px] font-medium px-3 py-1 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                                Reassign
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
      `}</style>
        </div>
    );
}

/* ─── COMPARISON MODAL ─── */
function ComparisonView({ show, onClose }: { show: boolean; onClose: () => void }) {
    if (!show) return null;

    const metrics = [
        { label: "Avg Task Time", robot: "8 min", human: "15 min" },
        { label: "Cost per Task", robot: "$0.80", human: "$3.50" },
        { label: "Quality Score", robot: "94%", human: "97%" },
        { label: "Consistency", robot: "99%", human: "85%" },
        { label: "Complex Tasks", robot: "Limited", human: "Full" },
        { label: "Availability", robot: "24/7", human: "Shift-based" },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div
                className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                style={{ animation: "fadeInUp 0.3s ease" }}
            >
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-bold text-gray-900">Robot vs Human Comparison</h3>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
                <div className="space-y-2">
                    <div className="grid grid-cols-3 gap-2 text-xs font-bold text-gray-500 px-3 pb-2 border-b">
                        <span>METRIC</span>
                        <span className="text-center" style={{ color: "#e8870e" }}>ROBOT</span>
                        <span className="text-center" style={{ color: "#16a34a" }}>HUMAN</span>
                    </div>
                    {metrics.map((m, idx) => (
                        <div key={idx} className="grid grid-cols-3 gap-2 text-sm px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                            <span className="font-medium text-gray-700">{m.label}</span>
                            <span className="text-center font-semibold" style={{ color: "#e8870e" }}>{m.robot}</span>
                            <span className="text-center font-semibold" style={{ color: "#16a34a" }}>{m.human}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-5 flex justify-end">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90" style={{ backgroundColor: "#1a5c2e" }}>
                        Close
                    </button>
                </div>
            </div>
            <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function TaskOrchestration() {
    const [expandedTask, setExpandedTask] = useState<string | null>(null);
    const [showComparison, setShowComparison] = useState(false);
    const [activeFilter, setActiveFilter] = useState<"all" | "robot" | "human" | "hybrid">("all");

    const robotTasks = [
        { label: "Clean sink & washbasin", type: "robot" as const, difficulty: 1 as const },
        { label: "Toilet bowl cleaning", type: "robot" as const, difficulty: 2 as const },
        { label: "Urinals cleaning", type: "robot" as const, difficulty: 1 as const },
        { label: "Counter tops & mirror cleaning", type: "robot" as const, difficulty: 1 as const },
        { label: "Pick up tissue paper", type: "robot" as const, difficulty: 1 as const },
        { label: "Clean spillage (small/medium)", type: "robot" as const, difficulty: 2 as const },
    ];

    const humanTasks = [
        { label: "Refill consumables (tissue/soap)", type: "human" as const, difficulty: 1 as const },
        { label: "Deep clean & detailing", type: "human" as const, difficulty: 3 as const },
        { label: "Handle large waste/biohazard", type: "human" as const, difficulty: 3 as const },
        { label: "Maintenance checks & reporting", type: "human" as const, difficulty: 2 as const },
        { label: "Customer-facing touch-ups", type: "human" as const, difficulty: 2 as const },
    ];

    const hybridTasks = [
        { label: "Pre-clean + human finish (restrooms)", type: "hybrid" as const, difficulty: 2 as const },
        { label: "Robot scrub + human inspection", type: "hybrid" as const, difficulty: 2 as const },
        { label: "Automated alert + human escalation", type: "hybrid" as const, difficulty: 3 as const },
    ];

    const toggleExpand = (label: string) => {
        setExpandedTask((prev) => (prev === label ? null : label));
    };

    const filteredRobotTasks = activeFilter === "all" || activeFilter === "robot" ? robotTasks : [];
    const filteredHumanTasks = activeFilter === "all" || activeFilter === "human" ? humanTasks : [];
    const showHybrid = activeFilter === "all" || activeFilter === "hybrid";

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Task Orchestration: ALIX vs. Human
                </h2>
                <p className="text-xs text-gray-500 mt-1">Click any task to view details, assign, or take action</p>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3 bg-white rounded-xl p-3" style={{ border: "1px solid #e5e7eb" }}>
                <div className="flex items-center gap-2">
                    {(["all", "robot", "human", "hybrid"] as const).map((filter) => {
                        const colors = { all: "#6b7280", robot: "#e8870e", human: "#16a34a", hybrid: "#7c3aed" };
                        return (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all duration-200"
                                style={{
                                    backgroundColor: activeFilter === filter ? colors[filter] : "#f3f4f6",
                                    color: activeFilter === filter ? "white" : "#6b7280",
                                }}
                            >
                                {filter}
                            </button>
                        );
                    })}
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowComparison(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                        <ArrowLeftRight className="w-3.5 h-3.5" /> Compare Metrics
                    </button>
                </div>
            </div>

            {/* Task Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRobotTasks.length > 0 && (
                    <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
                        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-200">
                            <div className="p-2.5 rounded-xl" style={{ backgroundColor: "#fef3e2" }}>
                                <Bot className="w-6 h-6" style={{ color: "#e8870e" }} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold" style={{ color: "#1a5c2e" }}>ALIX Robot Tasks</h3>
                                <p className="text-xs text-gray-500">{robotTasks.length} tasks • Automated execution</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {filteredRobotTasks.map((task) => (
                                <TaskItem
                                    key={task.label}
                                    label={task.label}
                                    type={task.type}
                                    isExpanded={expandedTask === task.label}
                                    onToggle={() => toggleExpand(task.label)}
                                    difficulty={task.difficulty}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {filteredHumanTasks.length > 0 && (
                    <div className="bg-gray-100 rounded-xl p-5" style={{ border: "1px solid #e5e7eb" }}>
                        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-200">
                            <div className="p-2.5 rounded-xl" style={{ backgroundColor: "#fef3e2" }}>
                                <Users className="w-6 h-6" style={{ color: "#e8870e" }} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold" style={{ color: "#1a5c2e" }}>Human Janitor Tasks</h3>
                                <p className="text-xs text-gray-500">{humanTasks.length} tasks • Manual execution</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {filteredHumanTasks.map((task) => (
                                <TaskItem
                                    key={task.label}
                                    label={task.label}
                                    type={task.type}
                                    isExpanded={expandedTask === task.label}
                                    onToggle={() => toggleExpand(task.label)}
                                    difficulty={task.difficulty}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Hybrid Tasks */}
            {showHybrid && (
                <div className="bg-white rounded-xl p-5" style={{ border: "2px dashed #7c3aed40" }}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-xl" style={{ backgroundColor: "#ede9fe" }}>
                            <Zap className="w-5 h-5" style={{ color: "#7c3aed" }} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold" style={{ color: "#7c3aed" }}>Hybrid Tasks</h3>
                            <p className="text-xs text-gray-500">Robot pre-clean + human finish — best of both worlds</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {hybridTasks.map((task) => (
                            <TaskItem
                                key={task.label}
                                label={task.label}
                                type={task.type}
                                isExpanded={expandedTask === task.label}
                                onToggle={() => toggleExpand(task.label)}
                                difficulty={task.difficulty}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Legend */}
            <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ backgroundColor: "#e8870e" }}>Robot</span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ backgroundColor: "#16a34a" }}>Human</span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ backgroundColor: "#7c3aed" }}>Hybrid</span>
                </div>
                <p className="text-sm text-gray-500 italic">Strategic Labor Utilization for Optimal Efficiency</p>
            </div>

            <ComparisonView show={showComparison} onClose={() => setShowComparison(false)} />
        </div>
    );
}
