"use client";

import React from "react";
import {
    X,
    AlertTriangle,
    Bot,
    MapPin,
    Clock,
    Camera,
    ShieldAlert,
    Cpu,
    BatteryLow,
    Navigation,
    Wrench,
    CircleX,
    Info,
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

export interface FailureAlertData {
    id: number;
    robotId: string;
    jobLocation: string;
    floor: string;
    failureReason: "obstacle" | "hardware" | "low_battery" | "navigation_error";
    severity: "critical" | "warning" | "info";
    timestamp: string;
    description: string;
    images: string[]; // placeholder image descriptions
    jobType: string;
    attemptedAction: string;
    resolution: string;
}

interface AlertDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: FailureAlertData | null;
}

const reasonIcons: Record<string, typeof AlertTriangle> = {
    obstacle: ShieldAlert,
    hardware: Wrench,
    low_battery: BatteryLow,
    navigation_error: Navigation,
};

const reasonLabels: Record<string, string> = {
    obstacle: "Obstacle Detected",
    hardware: "Hardware Issue",
    low_battery: "Low Battery",
    navigation_error: "Navigation Error",
};

const reasonColors: Record<string, { bg: string; text: string; border: string }> = {
    obstacle: { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    hardware: { bg: "#fffbeb", text: "#d97706", border: "#fde68a" },
    low_battery: { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    navigation_error: { bg: "#eff6ff", text: "#2563eb", border: "#bfdbfe" },
};

const severityStyles: Record<string, { bg: string; text: string; label: string }> = {
    critical: { bg: "#fef2f2", text: "#dc2626", label: "CRITICAL" },
    warning: { bg: "#fffbeb", text: "#d97706", label: "WARNING" },
    info: { bg: "#eff6ff", text: "#2563eb", label: "INFO" },
};

export default function AlertDetailModal({ isOpen, onClose, data }: AlertDetailModalProps) {
    if (!isOpen || !data) return null;

    const ReasonIcon = reasonIcons[data.failureReason] || AlertTriangle;
    const rColor = reasonColors[data.failureReason];
    const severity = severityStyles[data.severity];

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
                        <div className="p-2 rounded-xl" style={{ backgroundColor: rColor.bg }}>
                            <AlertTriangle className="w-5 h-5" style={{ color: rColor.text }} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold" style={{ color: C.textPrimary }}>
                                Robot Job Failure Alert
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                                    style={{ backgroundColor: severity.bg, color: severity.text }}
                                >
                                    {severity.label}
                                </span>
                                <span className="text-[10px]" style={{ color: C.textLight }}>
                                    Alert #{data.id}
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

                    {/* Robot ID & Job Location Info */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl p-3" style={{ backgroundColor: C.blueBg, border: `1px solid ${C.blueMid}` }}>
                            <div className="flex items-center gap-2 mb-2">
                                <Bot className="w-4 h-4" style={{ color: C.blue }} />
                                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.blue }}>Robot ID</p>
                            </div>
                            <p className="text-xl font-bold" style={{ color: C.blueDark }}>{data.robotId}</p>
                            <p className="text-[10px] mt-1" style={{ color: C.textMuted }}>
                                Task: {data.jobType}
                            </p>
                        </div>
                        <div className="rounded-xl p-3" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-center gap-2 mb-2">
                                <MapPin className="w-4 h-4" style={{ color: C.textMuted }} />
                                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Job Location</p>
                            </div>
                            <p className="text-base font-bold" style={{ color: C.textPrimary }}>{data.jobLocation}</p>
                            <p className="text-[10px] mt-1" style={{ color: C.textMuted }}>
                                Floor {data.floor}
                            </p>
                        </div>
                    </div>

                    {/* Failure Reason Card */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: rColor.bg, border: `1px solid ${rColor.border}` }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 rounded-lg" style={{ backgroundColor: `${rColor.text}15` }}>
                                <ReasonIcon className="w-5 h-5" style={{ color: rColor.text }} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold" style={{ color: rColor.text }}>
                                    Failure Reason: {reasonLabels[data.failureReason]}
                                </h4>
                                <p className="text-[10px] mt-0.5" style={{ color: C.textMuted }}>
                                    {data.attemptedAction}
                                </p>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: C.textBody }}>
                            {data.description}
                        </p>
                    </div>

                    {/* Captured Images Section */}
                    <div className="rounded-xl p-4" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                        <div className="flex items-center gap-2 mb-3">
                            <Camera className="w-4 h-4" style={{ color: C.textMuted }} />
                            <h4 className="text-sm font-bold" style={{ color: C.textPrimary }}>Captured Images</h4>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {data.images.map((desc, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-lg flex flex-col items-center justify-center p-3 text-center"
                                    style={{ backgroundColor: "#ffffff", border: `1px solid ${C.border}`, minHeight: "100px" }}
                                >
                                    <div className="p-2 rounded-lg mb-2" style={{ backgroundColor: C.blueBg }}>
                                        <Camera className="w-5 h-5" style={{ color: C.blue }} />
                                    </div>
                                    <p className="text-[9px] font-medium" style={{ color: C.textMuted }}>{desc}</p>
                                    <p className="text-[8px] mt-1" style={{ color: C.textLight }}>Image {idx + 1}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Timestamp & Resolution */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl p-3" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <Clock className="w-3.5 h-3.5" style={{ color: C.textMuted }} />
                                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textMuted }}>Failure Time</p>
                            </div>
                            <p className="text-sm font-bold" style={{ color: C.textPrimary }}>{data.timestamp}</p>
                        </div>
                        <div className="rounded-xl p-3" style={{ backgroundColor: C.orangeBg, border: `1px solid #fde68a` }}>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <Info className="w-3.5 h-3.5" style={{ color: C.orange }} />
                                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.orange }}>Resolution</p>
                            </div>
                            <p className="text-sm font-semibold" style={{ color: C.textBody }}>{data.resolution}</p>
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
