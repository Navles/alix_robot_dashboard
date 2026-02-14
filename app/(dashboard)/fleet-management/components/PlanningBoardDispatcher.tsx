"use client";

import React from "react";
import {
    AlertTriangle,
    Clock,
    Bot,
    Users,
    ToggleLeft,
    SlidersHorizontal,
    BarChart3,
    Pencil,
    Shield,
    Wrench,
} from "lucide-react";

/* ─── DEMAND & SLA TIMELINE ─── */
function DemandSLATimeline() {
    const countdownBars = [
        { label: "Restroom A", time: "0m 13", remaining: 85, level: "ok" },
        { label: "Restroom B", time: "5m high", remaining: 35, level: "warning" },
        { label: "Restroom C", time: "0m 30", remaining: 60, level: "ok" },
    ];

    return (
        <div className="bg-gray-100 rounded-xl p-5 flex flex-col h-full" style={{ border: "1px solid #e5e7eb" }}>
            <h3 className="text-base font-bold text-gray-900 mb-4">
                Demand &amp; SLA Timeline
            </h3>

            {/* SLA Countdown Bars */}
            <div className="space-y-1 mb-5">
                <p className="text-xs font-semibold text-gray-600 mb-2">
                    Restroom SLA countdown bars
                </p>
                {countdownBars.map((bar, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <div className="flex-1 h-5 bg-gray-200 rounded-full overflow-hidden relative">
                            <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                    width: `${bar.remaining}%`,
                                    backgroundColor:
                                        bar.level === "warning" ? "#dc2626" : "#e8870e",
                                }}
                            />
                        </div>
                        <div className="flex items-center gap-1 min-w-[80px]">
                            <span className="text-[10px] text-gray-500">{bar.time}</span>
                            {bar.level === "warning" && (
                                <AlertTriangle className="w-3 h-3 text-red-500" />
                            )}
                        </div>
                        <span className="text-[10px] text-gray-400">Time remaining</span>
                    </div>
                ))}
            </div>

            {/* Predicted service times */}
            <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    <p className="text-xs font-semibold text-gray-600">
                        Predicted service times
                    </p>
                </div>
                <div className="flex gap-1">
                    {[60, 45, 70, 55, 80, 65, 50, 75].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 rounded-sm transition-all duration-500"
                            style={{
                                height: `${h * 0.4}px`,
                                backgroundColor: i % 2 === 0 ? "#e8870e" : "#f5b861",
                                opacity: 0.8,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Incident queue */}
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-3.5 h-3.5 text-gray-500" />
                    <Wrench className="w-3.5 h-3.5 text-gray-500" />
                    <p className="text-xs font-semibold text-gray-600">
                        Incident queue management
                    </p>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden flex">
                    <div className="h-full" style={{ width: "30%", backgroundColor: "#dc2626" }} />
                    <div className="h-full" style={{ width: "25%", backgroundColor: "#e8870e" }} />
                    <div className="h-full" style={{ width: "20%", backgroundColor: "#fbbf24" }} />
                    <div className="h-full" style={{ width: "25%", backgroundColor: "#22c55e" }} />
                </div>
            </div>
        </div>
    );
}

/* ─── GANTT SCHEDULE ─── */
function GanttSchedule() {
    const alixTasks = [
        { start: 5, width: 25, color: "#e8870e", label: "Travel" },
        { start: 32, width: 30, color: "#f5b861", label: "Clean" },
        { start: 65, width: 20, color: "#e8870e", label: "Charge" },
    ];

    const alixTasks2 = [
        { start: 0, width: 15, color: "#f5b861", label: "" },
        { start: 20, width: 35, color: "#e8870e", label: "" },
        { start: 60, width: 25, color: "#f5b861", label: "" },
    ];

    const humanTasks = [
        { start: 0, width: 20, color: "#e8870e", label: "" },
        { start: 25, width: 40, color: "#f5b861", label: "" },
        { start: 70, width: 25, color: "#e8870e", label: "" },
    ];

    const humanTasks2 = [
        { start: 5, width: 30, color: "#f5b861", label: "" },
        { start: 40, width: 25, color: "#e8870e", label: "" },
        { start: 70, width: 28, color: "#f5b861", label: "" },
    ];

    const renderSwimlane = (
        tasks: typeof alixTasks,
        key: string
    ) => (
        <div key={key} className="relative h-6 bg-gray-200 rounded overflow-hidden">
            {tasks.map((task, idx) => (
                <div
                    key={idx}
                    className="absolute top-0.5 bottom-0.5 rounded transition-all duration-500"
                    style={{
                        left: `${task.start}%`,
                        width: `${task.width}%`,
                        backgroundColor: task.color,
                    }}
                >
                    {task.label && (
                        <span className="text-[9px] text-white font-medium px-1 truncate block leading-5">
                            {task.label}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );

    return (
        <div className="bg-gray-100 rounded-xl p-5 flex flex-col h-full" style={{ border: "1px solid #e5e7eb" }}>
            <h3 className="text-base font-bold text-gray-900 mb-4">
                Dual-Layer Gantt Schedule
            </h3>

            {/* Timeline ruler */}
            <div className="flex justify-between text-[10px] text-gray-400 mb-1 px-1">
                {["8:00", "9:00", "10:00", "11:00", "12:00", "13:00", "14:00"].map(
                    (t) => (
                        <span key={t}>{t}</span>
                    )
                )}
            </div>
            <div className="h-px bg-gray-300 mb-4" />

            {/* ALIX Units Swimlane */}
            <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                    <Bot className="w-4 h-4" style={{ color: "#e8870e" }} />
                    <p className="text-xs font-bold text-gray-700">
                        ALIX Units Swimlane
                    </p>
                </div>
                <div className="space-y-1.5">
                    {renderSwimlane(alixTasks, "alix1")}
                    {renderSwimlane(alixTasks2, "alix2")}
                </div>
                <p className="text-[10px] text-gray-500 mt-1.5 text-center">
                    Travel → Clean → Charge cycles
                </p>
            </div>

            {/* Separator with highlight zone */}
            <div className="relative h-4 mb-4">
                <div
                    className="absolute left-[30%] right-[40%] top-0 bottom-0 rounded"
                    style={{ backgroundColor: "rgba(232,135,14,0.1)" }}
                />
                <div className="absolute left-0 right-0 top-1/2 h-px bg-gray-300" />
            </div>

            {/* Human Janitors Swimlane */}
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4" style={{ color: "#e8870e" }} />
                    <p className="text-xs font-bold text-gray-700">
                        Human Janitors Swimlane
                    </p>
                </div>
                <div className="space-y-1.5">
                    {renderSwimlane(humanTasks, "human1")}
                    {renderSwimlane(humanTasks2, "human2")}
                </div>
                <p className="text-[10px] text-gray-500 mt-1.5 text-center">
                    Inspection, refill, maintenance tasks
                </p>
            </div>
        </div>
    );
}

/* ─── OPTIMIZER CONTROLS ─── */
function OptimizerControls() {
    return (
        <div className="bg-gray-100 rounded-xl p-5 flex flex-col h-full" style={{ border: "1px solid #e5e7eb" }}>
            <h3 className="text-base font-bold text-gray-900 mb-5">
                Optimizer Controls
            </h3>

            <div className="space-y-5 flex-1">
                {/* Objective toggles */}
                <div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                        Objective toggles
                    </p>
                    <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <SlidersHorizontal className="w-3 h-3 text-gray-400" />
                                    <div className="w-16 h-1 bg-gray-300 rounded" />
                                </div>
                                <ToggleLeft
                                    className="w-6 h-6"
                                    style={{ color: i <= 2 ? "#e8870e" : "#d1d5db" }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Minimize SLA breaches */}
                <div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                        Minimize SLA breaches
                    </p>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full"
                            style={{ width: "75%", backgroundColor: "#1a5c2e" }}
                        />
                    </div>
                </div>

                {/* Balance workload */}
                <div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                        Balance workload
                    </p>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full"
                            style={{ width: "60%", backgroundColor: "#6b7280" }}
                        />
                    </div>
                </div>

                {/* Manual overrides */}
                <div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">
                        Manual overrides
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-5 bg-gray-200 rounded overflow-hidden">
                            <div
                                className="h-full rounded"
                                style={{ width: "65%", backgroundColor: "#e8870e" }}
                            />
                        </div>
                        <button className="p-1.5 rounded hover:bg-white transition-colors">
                            <Pencil className="w-3.5 h-3.5 text-gray-500" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function PlanningBoardDispatcher() {
    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: "#1a5c2e" }}
                >
                    Planning Board and Dispatcher
                </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-3">
                    <DemandSLATimeline />
                </div>
                <div className="lg:col-span-6">
                    <GanttSchedule />
                </div>
                <div className="lg:col-span-3">
                    <OptimizerControls />
                </div>
            </div>

            {/* Bottom forecast bar */}
            <div
                className="bg-gray-100 rounded-xl p-4 flex items-center gap-4"
                style={{ border: "1px solid #e5e7eb" }}
            >
                <p className="text-xs font-semibold text-gray-700">
                    Next 2-8 hours: Demand vs Capacity forecast
                </p>
                <div className="flex-1 flex items-end gap-0.5 h-8">
                    {[40, 55, 70, 45, 80, 60, 50, 75, 65, 85, 55, 70, 45, 60, 80, 50].map(
                        (h, i) => (
                            <div
                                key={i}
                                className="flex-1 rounded-t-sm transition-all duration-500"
                                style={{
                                    height: `${h}%`,
                                    backgroundColor:
                                        h > 70 ? "#e8870e" : h > 50 ? "#f5b861" : "#fde68a",
                                }}
                            />
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
