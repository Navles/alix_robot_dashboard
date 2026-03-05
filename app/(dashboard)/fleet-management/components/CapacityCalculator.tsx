"use client";

import React, { useState, useMemo } from "react";
import {
    Calculator,
    Clock,
    MapPin,
    BatteryCharging,
    Target,
    TrendingUp,
    Zap,
    Bot,
    Timer,
} from "lucide-react";

/* ─── PROJECT THEME (matches Command Center) ─── */
const C = {
    blue: "#2563eb",
    blueDark: "#1e40af",
    blueBg: "#eff6ff",
    blueMid: "#bfdbfe",
    green: "#16a34a",
    greenBg: "#dcfce7",
    orange: "#f59e0b",
    orangeBg: "#fffbeb",
    red: "#dc2626",
    redBg: "#fef2f2",
    border: "#e5e7eb",
    sectionBg: "#f3f4f6",
    textPrimary: "#111827",
    textBody: "#374151",
    textMuted: "#6b7280",
    textLight: "#9ca3af",
};

export default function CapacityCalculator() {
    const [totalToilets, setTotalToilets] = useState(50);
    const [avgCleaningTime, setAvgCleaningTime] = useState(12);   // minutes
    const [avgTravelTime, setAvgTravelTime] = useState(5);        // minutes
    const [chargingTime, setChargingTime] = useState(60);         // minutes
    const [robotBatteryLife, setRobotBatteryLife] = useState(180); // minutes per charge
    const [workingHours, setWorkingHours] = useState(16);         // hours per day

    const results = useMemo(() => {
        const timePerToilet = avgCleaningTime + avgTravelTime; // minutes per toilet
        const toiletsPerCharge = Math.floor(robotBatteryLife / timePerToilet);
        const totalWorkMinutes = workingHours * 60;
        const cycleTime = robotBatteryLife + chargingTime; // one full charge + cleaning cycle
        const cyclesPerDay = Math.floor(totalWorkMinutes / cycleTime);
        const toiletsPerDay = cyclesPerDay * toiletsPerCharge;
        const totalCleaningTimeNeeded = totalToilets * timePerToilet; // minutes
        const robotsNeeded = Math.ceil(totalCleaningTimeNeeded / (cyclesPerDay * robotBatteryLife));
        const estimatedCompletionTime = totalCleaningTimeNeeded; // minutes with 1 robot
        const utilizationRate = Math.min(100, Math.round((totalCleaningTimeNeeded / totalWorkMinutes) * 100));

        return {
            timePerToilet,
            toiletsPerCharge,
            cyclesPerDay,
            toiletsPerDay,
            totalCleaningTimeNeeded,
            estimatedCompletionTime,
            robotsNeeded: Math.max(1, robotsNeeded),
            utilizationRate,
        };
    }, [totalToilets, avgCleaningTime, avgTravelTime, chargingTime, robotBatteryLife, workingHours]);

    const formatTime = (minutes: number) => {
        const hrs = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hrs === 0) return `${mins}m`;
        if (mins === 0) return `${hrs}h`;
        return `${hrs}h ${mins}m`;
    };

    return (
        <div className="bg-white rounded-xl p-5">
            <div className="grid grid-cols-12 gap-5">
                {/* ── LEFT: Inputs ── */}
                <div className="col-span-5 space-y-3">
                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.blue }} />
                        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.blue }}>Input Parameters</span>
                    </div>

                    {/* Input Fields */}
                    {[
                        { label: "Total Toilets in Facility", value: totalToilets, setter: setTotalToilets, icon: Target, min: 1, max: 500, unit: "units" },
                        { label: "Avg. Cleaning Time / Toilet", value: avgCleaningTime, setter: setAvgCleaningTime, icon: Clock, min: 1, max: 60, unit: "min" },
                        { label: "Avg. Travel Time Between", value: avgTravelTime, setter: setAvgTravelTime, icon: MapPin, min: 1, max: 30, unit: "min" },
                        { label: "Robot Charging Time", value: chargingTime, setter: setChargingTime, icon: BatteryCharging, min: 15, max: 180, unit: "min" },
                        { label: "Battery Life Per Charge", value: robotBatteryLife, setter: setRobotBatteryLife, icon: Zap, min: 30, max: 480, unit: "min" },
                        { label: "Working Hours / Day", value: workingHours, setter: setWorkingHours, icon: Timer, min: 1, max: 24, unit: "hrs" },
                    ].map(({ label, value, setter, icon: Icon, min, max, unit }) => (
                        <div key={label} className="rounded-lg p-2.5" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-1.5">
                                    <Icon className="w-3 h-3" style={{ color: C.blue }} />
                                    <span className="text-[10px] font-medium" style={{ color: C.textBody }}>{label}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <input
                                        type="number"
                                        value={value}
                                        onChange={(e) => setter(Math.max(min, Math.min(max, Number(e.target.value) || min)))}
                                        className="w-14 text-right text-xs font-bold rounded-md px-1.5 py-0.5 outline-none focus:ring-2"
                                        style={{
                                            color: C.blueDark,
                                            backgroundColor: "#ffffff",
                                            border: `1px solid ${C.blueMid}`,
                                        }}
                                        min={min}
                                        max={max}
                                    />
                                    <span className="text-[9px] font-medium" style={{ color: C.textLight }}>{unit}</span>
                                </div>
                            </div>
                            <input
                                type="range"
                                value={value}
                                onChange={(e) => setter(Number(e.target.value))}
                                min={min}
                                max={max}
                                className="w-full h-1 rounded-full appearance-none cursor-pointer"
                                style={{
                                    background: `linear-gradient(to right, ${C.blue} 0%, ${C.blue} ${((value - min) / (max - min)) * 100}%, ${C.border} ${((value - min) / (max - min)) * 100}%, ${C.border} 100%)`,
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* ── RIGHT: Output Results ── */}
                <div className="col-span-7 space-y-3">
                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: C.green }} />
                        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.green }}>Estimated Output</span>
                    </div>

                    {/* Primary Results */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl p-4 text-center" style={{ backgroundColor: C.blueBg, border: `1px solid ${C.blueMid}` }}>
                            <Bot className="w-6 h-6 mx-auto mb-2" style={{ color: C.blue }} />
                            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Toilets / Day</p>
                            <p className="text-3xl font-bold mt-1" style={{ color: C.blueDark }}>{results.toiletsPerDay}</p>
                            <p className="text-[9px] mt-1" style={{ color: C.textLight }}>per single robot</p>
                        </div>
                        <div className="rounded-xl p-4 text-center" style={{ backgroundColor: C.greenBg, border: `1px solid #bbf7d0` }}>
                            <Target className="w-6 h-6 mx-auto mb-2" style={{ color: C.green }} />
                            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Robots Needed</p>
                            <p className="text-3xl font-bold mt-1" style={{ color: C.green }}>{results.robotsNeeded}</p>
                            <p className="text-[9px] mt-1" style={{ color: C.textLight }}>to cover {totalToilets} toilets</p>
                        </div>
                    </div>

                    {/* Detailed Breakdown */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: C.textMuted }}>Detailed Breakdown</h4>
                        <div className="space-y-2.5">
                            {[
                                { label: "Time per toilet (clean + travel)", value: formatTime(results.timePerToilet), color: C.blue },
                                { label: "Toilets per charge cycle", value: `${results.toiletsPerCharge} toilets`, color: C.blue },
                                { label: "Charge cycles per day", value: `${results.cyclesPerDay} cycles`, color: C.blue },
                                { label: "Total cleaning time needed", value: formatTime(results.totalCleaningTimeNeeded), color: C.orange },
                                { label: "Robot utilization rate", value: `${results.utilizationRate}%`, color: results.utilizationRate > 85 ? C.red : results.utilizationRate > 60 ? C.orange : C.green },
                            ].map(({ label, value, color }) => (
                                <div key={label} className="flex items-center justify-between py-1.5 px-2 rounded-lg" style={{ backgroundColor: "#ffffff", border: `1px solid ${C.border}` }}>
                                    <span className="text-[10px] font-medium" style={{ color: C.textBody }}>{label}</span>
                                    <span className="text-xs font-bold" style={{ color }}>{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Utilization Bar */}
                    <div className="rounded-xl p-3" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold" style={{ color: C.textBody }}>
                                <TrendingUp className="w-3 h-3 inline mr-1" style={{ color: C.blue }} />
                                Daily Capacity Utilization
                            </span>
                            <span className="text-xs font-bold" style={{
                                color: results.utilizationRate > 85 ? C.red : results.utilizationRate > 60 ? C.orange : C.green
                            }}>
                                {results.utilizationRate}%
                            </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: C.border }}>
                            <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                    width: `${results.utilizationRate}%`,
                                    backgroundColor: results.utilizationRate > 85 ? C.red : results.utilizationRate > 60 ? C.orange : C.green,
                                }}
                            />
                        </div>
                        <div className="flex justify-between mt-1">
                            <span className="text-[8px]" style={{ color: C.textLight }}>0%</span>
                            <span className="text-[8px]" style={{ color: C.textLight }}>Optimal: 60-85%</span>
                            <span className="text-[8px]" style={{ color: C.textLight }}>100%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
