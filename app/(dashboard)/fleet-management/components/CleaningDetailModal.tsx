"use client";

import React from "react";
import {
    X,
    Droplets,
    Sparkles,
    Clock,
    MapPin,
    Bot,
    CheckCircle2,
    AlertTriangle,
    Timer,
    TrendingDown,
    TrendingUp,
    Calendar,
} from "lucide-react";

/* ─── PROJECT THEME (matches Command Center) ─── */
const C = {
    blue: "#2563eb",
    blueDark: "#1e40af",
    blueBg: "#eff6ff",
    blueMid: "#bfdbfe",
    orange: "#f59e0b",
    orangeBg: "#fffbeb",
    green: "#16a34a",
    greenBg: "#dcfce7",
    red: "#dc2626",
    redBg: "#fef2f2",
    border: "#e5e7eb",
    sectionBg: "#f3f4f6",
    textPrimary: "#111827",
    textBody: "#374151",
    textMuted: "#6b7280",
    textLight: "#9ca3af",
};

export interface ToiletCleaningData {
    id: string;
    name: string;
    floor: string;
    type: "Male" | "Female" | "Special";
    beforeCleaning: {
        dirtLevel: number;        // percentage
        timestamp: string;
        detectedBy: string;       // sensor name
    };
    afterCleaning: {
        cleanlinessLevel: number; // percentage
        timestamp: string;
    };
    duration: number;             // in minutes
    robotId: string;
    status: "completed" | "in-progress" | "pending";
    mapPosition: { x: number; y: number };
}

interface CleaningDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: ToiletCleaningData | null;
}

export default function CleaningDetailModal({ isOpen, onClose, data }: CleaningDetailModalProps) {
    if (!isOpen || !data) return null;

    const dirtReduction = data.beforeCleaning.dirtLevel - (100 - data.afterCleaning.cleanlinessLevel);
    const efficiencyScore = Math.round((data.afterCleaning.cleanlinessLevel / 100) * 100);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col"
                style={{ animation: "fadeInUp 0.25s ease", border: `1px solid ${C.border}`, maxHeight: "90vh" }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* ── Header ── */}
                <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl" style={{ backgroundColor: C.blueBg }}>
                            <Droplets className="w-5 h-5" style={{ color: C.blue }} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold" style={{ color: C.textPrimary }}>
                                Cleaning Details — {data.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                                    style={{
                                        backgroundColor: data.type === "Male" ? "#dbeafe" : data.type === "Female" ? "#fce7f3" : "#e0e7ff",
                                        color: data.type === "Male" ? "#1d4ed8" : data.type === "Female" ? "#be185d" : "#4338ca",
                                    }}
                                >
                                    {data.type}
                                </span>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                                    style={{ backgroundColor: C.sectionBg, color: C.textMuted }}
                                >
                                    Floor {data.floor}
                                </span>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1"
                                    style={{
                                        backgroundColor: data.status === "completed" ? C.greenBg : data.status === "in-progress" ? C.orangeBg : C.sectionBg,
                                        color: data.status === "completed" ? C.green : data.status === "in-progress" ? C.orange : C.textMuted,
                                    }}
                                >
                                    {data.status === "completed" ? <CheckCircle2 className="w-3 h-3" /> : <Timer className="w-3 h-3" />}
                                    {data.status}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                        style={{ color: C.red }}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* ── Content ── */}
                <div className="p-6 space-y-5 overflow-y-auto flex-1">

                    {/* Before & After Cards — Side by Side */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Before Cleaning */}
                        <div className="rounded-xl p-4" style={{ backgroundColor: C.redBg, border: `1px solid #fecaca` }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#fee2e2" }}>
                                    <AlertTriangle className="w-4 h-4" style={{ color: C.red }} />
                                </div>
                                <h4 className="text-sm font-bold" style={{ color: C.red }}>Before Cleaning</h4>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: "#b91c1c" }}>Dirt Level Detected</p>
                                    <div className="flex items-end gap-2">
                                        <span className="text-3xl font-bold" style={{ color: C.red }}>{data.beforeCleaning.dirtLevel}%</span>
                                        <TrendingUp className="w-4 h-4 mb-1" style={{ color: C.red }} />
                                    </div>
                                    <div className="w-full h-2 rounded-full mt-2 overflow-hidden" style={{ backgroundColor: "#fecaca" }}>
                                        <div className="h-full rounded-full transition-all" style={{ width: `${data.beforeCleaning.dirtLevel}%`, backgroundColor: C.red }} />
                                    </div>
                                </div>
                                <div className="pt-2" style={{ borderTop: "1px solid #fecaca" }}>
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Calendar className="w-3 h-3" style={{ color: "#b91c1c" }} />
                                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#b91c1c" }}>Detected At</p>
                                    </div>
                                    <p className="text-sm font-semibold" style={{ color: C.textPrimary }}>{data.beforeCleaning.timestamp}</p>
                                </div>
                                <div>
                                    <p className="text-[10px]" style={{ color: C.textMuted }}>
                                        Sensor: <span className="font-semibold">{data.beforeCleaning.detectedBy}</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* After Cleaning */}
                        <div className="rounded-xl p-4" style={{ backgroundColor: C.greenBg, border: `1px solid #bbf7d0` }}>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#bbf7d0" }}>
                                    <Sparkles className="w-4 h-4" style={{ color: C.green }} />
                                </div>
                                <h4 className="text-sm font-bold" style={{ color: C.green }}>After Cleaning</h4>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: "#15803d" }}>Cleanliness Level</p>
                                    <div className="flex items-end gap-2">
                                        <span className="text-3xl font-bold" style={{ color: C.green }}>{data.afterCleaning.cleanlinessLevel}%</span>
                                        <TrendingDown className="w-4 h-4 mb-1" style={{ color: C.green }} />
                                    </div>
                                    <div className="w-full h-2 rounded-full mt-2 overflow-hidden" style={{ backgroundColor: "#bbf7d0" }}>
                                        <div className="h-full rounded-full transition-all" style={{ width: `${data.afterCleaning.cleanlinessLevel}%`, backgroundColor: C.green }} />
                                    </div>
                                </div>
                                <div className="pt-2" style={{ borderTop: "1px solid #bbf7d0" }}>
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Calendar className="w-3 h-3" style={{ color: "#15803d" }} />
                                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#15803d" }}>Completed At</p>
                                    </div>
                                    <p className="text-sm font-semibold" style={{ color: C.textPrimary }}>{data.afterCleaning.timestamp}</p>
                                </div>
                                <div>
                                    <p className="text-[10px]" style={{ color: C.textMuted }}>
                                        Efficiency: <span className="font-semibold" style={{ color: C.green }}>{efficiencyScore}%</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cleaning Duration & Robot Info */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl p-3 text-center" style={{ backgroundColor: C.blueBg, border: `1px solid ${C.blueMid}` }}>
                            <Clock className="w-5 h-5 mx-auto mb-1.5" style={{ color: C.blue }} />
                            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Duration</p>
                            <p className="text-xl font-bold mt-1" style={{ color: C.blueDark }}>{data.duration} min</p>
                        </div>
                        <div className="rounded-xl p-3 text-center" style={{ backgroundColor: C.blueBg, border: `1px solid ${C.blueMid}` }}>
                            <Bot className="w-5 h-5 mx-auto mb-1.5" style={{ color: C.blue }} />
                            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Robot</p>
                            <p className="text-xl font-bold mt-1" style={{ color: C.blueDark }}>{data.robotId}</p>
                        </div>
                        <div className="rounded-xl p-3 text-center" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <TrendingDown className="w-5 h-5 mx-auto mb-1.5" style={{ color: C.green }} />
                            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Dirt Reduced</p>
                            <p className="text-xl font-bold mt-1" style={{ color: C.green }}>{dirtReduction}%</p>
                        </div>
                    </div>

                    {/* Live Map Section */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                <MapPin className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold" style={{ color: C.textPrimary }}>Cleaning Location</h4>
                                <p className="text-[9px]" style={{ color: C.textLight }}>Robot path on facility map at time of cleaning</p>
                            </div>
                        </div>
                        {/* Mini Map Visualization */}
                        <div className="relative rounded-lg overflow-hidden" style={{ height: "160px", backgroundColor: "#ffffff", border: `1px solid ${C.border}` }}>
                            <svg viewBox="0 0 100 60" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                                {/* Grid lines */}
                                {[0, 20, 40, 60, 80, 100].map(x => (
                                    <line key={`vg-${x}`} x1={x} y1="0" x2={x} y2="60" stroke="#f0f0f0" strokeWidth="0.3" />
                                ))}
                                {[0, 15, 30, 45, 60].map(y => (
                                    <line key={`hg-${y}`} x1="0" y1={y} x2="100" y2={y} stroke="#f0f0f0" strokeWidth="0.3" />
                                ))}

                                {/* Floor plan outline */}
                                <rect x="5" y="5" width="40" height="50" rx="2" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.5" strokeDasharray="2 1" />
                                <text x="25" y="12" textAnchor="middle" fontSize="3.5" fill="#b91c1c" fontWeight="bold">FEMALE</text>

                                <rect x="55" y="5" width="40" height="50" rx="2" fill="#eff6ff" stroke="#93c5fd" strokeWidth="0.5" strokeDasharray="2 1" />
                                <text x="75" y="12" textAnchor="middle" fontSize="3.5" fill="#1d4ed8" fontWeight="bold">MALE</text>

                                {/* Cleaning location marker */}
                                <circle cx={data.mapPosition.x} cy={data.mapPosition.y} r="3.5" fill={C.blue} opacity="0.2">
                                    <animate attributeName="r" values="3.5;6;3.5" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" values="0.2;0.05;0.2" dur="2s" repeatCount="indefinite" />
                                </circle>
                                <circle cx={data.mapPosition.x} cy={data.mapPosition.y} r="2" fill={C.blue} />
                                <circle cx={data.mapPosition.x} cy={data.mapPosition.y} r="1" fill="white" />

                                {/* Robot icon at position */}
                                <text x={data.mapPosition.x} y={data.mapPosition.y - 5} textAnchor="middle" fontSize="3" fill={C.blue} fontWeight="bold">
                                    🤖 {data.robotId}
                                </text>

                                {/* Timestamp label */}
                                <rect x={data.mapPosition.x - 12} y={data.mapPosition.y + 4} width="24" height="6" rx="1.5" fill={C.blue} />
                                <text x={data.mapPosition.x} y={data.mapPosition.y + 8.5} textAnchor="middle" fontSize="2.5" fill="white" fontWeight="bold">
                                    {data.afterCleaning.timestamp}
                                </text>
                            </svg>
                        </div>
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
    );
}
