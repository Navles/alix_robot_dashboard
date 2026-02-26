"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    Bot,
    HardHat,
    Activity,
    BatteryCharging,
    Droplets,
    AlertTriangle,
    CalendarClock,
    Smartphone,
    Wifi,
    Users,
    MapPin,
    Coffee,
    Award,
    Shield,
    Circle,
    ChevronRight,
    TrendingUp,
    Zap,
} from "lucide-react";

/* ─── ANIMATED COUNTER ─── */
function AnimatedCounter({
    target,
    suffix = "",
    color = "#1a5c2e",
    delay = 0,
}: {
    target: number;
    suffix?: string;
    color?: string;
    delay?: number;
}) {
    const [count, setCount] = useState(0);
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) return;
        const t = setTimeout(() => {
            hasRun.current = true;
            const steps = 40;
            const inc = target / steps;
            let current = 0;
            const interval = setInterval(() => {
                current += inc;
                if (current >= target) {
                    setCount(target);
                    clearInterval(interval);
                } else {
                    setCount(Math.round(current));
                }
            }, 25);
        }, delay);
        return () => clearTimeout(t);
    }, [target, delay]);

    return (
        <span className="text-2xl font-black" style={{ color }}>
            {count}
            {suffix}
        </span>
    );
}

/* ─── ANIMATED PROGRESS BAR ─── */
function AnimatedBar({
    value,
    color,
    delay = 0,
    label,
}: {
    value: number;
    color: string;
    delay?: number;
    label: string;
}) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const t = setTimeout(() => setWidth(value), delay);
        return () => clearTimeout(t);
    }, [value, delay]);

    return (
        <div>
            <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-gray-600">{label}</span>
                <span className="text-[10px] font-bold" style={{ color }}>
                    {value}%
                </span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${width}%`,
                        backgroundColor: color,
                        transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                />
            </div>
        </div>
    );
}

/* ─── FEATURE ITEM WITH STAGGER ─── */
function FeatureItem({
    icon: Icon,
    label,
    index,
    status,
}: {
    icon: React.ElementType;
    label: string;
    index: number;
    status?: "active" | "warning" | "idle";
}) {
    const [visible, setVisible] = useState(false);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 80 * index);
        return () => clearTimeout(t);
    }, [index]);

    const statusColors = {
        active: "#16a34a",
        warning: "#e8870e",
        idle: "#9ca3af",
    };

    return (
        <div
            className="flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all duration-300 cursor-pointer group"
            style={{
                opacity: visible ? 1 : 0,
                transform: visible
                    ? hovered
                        ? "translateX(4px)"
                        : "translateX(0)"
                    : "translateX(-12px)",
                backgroundColor: hovered ? "rgba(255,255,255,0.7)" : "transparent",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div
                className="p-1.5 rounded-md transition-all duration-300"
                style={{
                    backgroundColor: hovered ? "rgba(232,135,14,0.2)" : "rgba(232,135,14,0.1)",
                    transform: hovered ? "scale(1.15) rotate(5deg)" : "scale(1) rotate(0deg)",
                }}
            >
                <Icon className="w-3.5 h-3.5" style={{ color: "#e8870e" }} />
            </div>
            <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors flex-1">
                {label}
            </span>
            {status && (
                <div className="flex items-center gap-1.5">
                    <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                            backgroundColor: statusColors[status],
                            animation: status === "active" ? "pulse 1.5s infinite" : "none",
                        }}
                    />
                    <span
                        className="text-[9px] font-semibold uppercase"
                        style={{ color: statusColors[status] }}
                    >
                        {status}
                    </span>
                </div>
            )}
            <ChevronRight
                className="w-3 h-3 text-gray-300 transition-all duration-200"
                style={{
                    opacity: hovered ? 1 : 0,
                    transform: hovered ? "translateX(0)" : "translateX(-4px)",
                }}
            />
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function FleetDeviceManagement() {
    const robotFeatures = [
        { icon: Activity, label: "Live status & health telemetry", status: "active" as const },
        { icon: BatteryCharging, label: "Battery & charge management", status: "active" as const },
        { icon: Droplets, label: "Water/chemical/bin capacity tracking", status: "warning" as const },
        { icon: AlertTriangle, label: "Fault detection & troubleshooting", status: "active" as const },
        { icon: CalendarClock, label: "Maintenance schedules & MTBF", status: "idle" as const },
        { icon: Wifi, label: "Remote control & firmware updates", status: "active" as const },
    ];

    const humanFeatures = [
        { icon: CalendarClock, label: "Shift scheduling & attendance", status: "active" as const },
        { icon: MapPin, label: "Zone assignments & task queues", status: "active" as const },
        { icon: Smartphone, label: "Mobile app for janitors", status: "active" as const },
        { icon: Coffee, label: "Break handling & replanning", status: "idle" as const },
        { icon: Award, label: "Skills & certifications tracking", status: "idle" as const },
        { icon: Shield, label: "Workload & compliance monitoring", status: "warning" as const },
    ];

    return (
        <div className="space-y-6">
            {/* <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Fleet and Device Management
                </h2>
            </div> */}

            {/* Live Fleet Summary Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Robots", value: 10, icon: Bot, color: "#e8870e", suffix: "" },
                    { label: "Active Now", value: 8, icon: Zap, color: "#16a34a", suffix: "" },
                    { label: "Staff On Duty", value: 12, icon: Users, color: "#2563eb", suffix: "" },
                    { label: "Uptime", value: 99, icon: TrendingUp, color: "#7c3aed", suffix: "%" },
                ].map((stat, idx) => (
                    <div
                        key={idx}
                        className="bg-white rounded-xl p-4 flex items-center gap-3 transition-all duration-300 hover:shadow-md"
                        style={{ border: "1px solid #e5e7eb" }}
                    >
                        <div className="p-2 rounded-lg" style={{ backgroundColor: `${stat.color}15` }}>
                            <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                        </div>
                        <div>
                            <AnimatedCounter target={stat.value} suffix={stat.suffix} color={stat.color} delay={idx * 150} />
                            <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ALIX Robot Fleet */}
                <div
                    className="bg-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                    style={{ border: "1px solid #e5e7eb" }}
                >
                    <div className="flex items-center gap-3 mb-3 pb-4 border-b border-gray-200">
                        <div className="p-2.5 rounded-xl relative" style={{ backgroundColor: "#fef3e2" }}>
                            <Bot className="w-6 h-6" style={{ color: "#e8870e" }} />
                            <span
                                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-gray-100 animate-pulse"
                                style={{ backgroundColor: "#16a34a" }}
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold" style={{ color: "#e8870e" }}>ALIX Robot Fleet</h3>
                            <p className="text-xs text-gray-500">6 capabilities • 8 active units</p>
                        </div>
                    </div>

                    {/* Animated health bars */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <AnimatedBar value={92} color="#16a34a" delay={200} label="Fleet Health" />
                        <AnimatedBar value={78} color="#e8870e" delay={400} label="Avg Battery" />
                    </div>

                    <div className="space-y-0.5">
                        {robotFeatures.map((feature, idx) => (
                            <FeatureItem key={idx} icon={feature.icon} label={feature.label} index={idx} status={feature.status} />
                        ))}
                    </div>
                </div>

                {/* Human Workforce */}
                <div
                    className="bg-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                    style={{ border: "1px solid #e5e7eb" }}
                >
                    <div className="flex items-center gap-3 mb-3 pb-4 border-b border-gray-200">
                        <div className="p-2.5 rounded-xl relative" style={{ backgroundColor: "#fef3e2" }}>
                            <HardHat className="w-6 h-6" style={{ color: "#e8870e" }} />
                            <span
                                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-gray-100 animate-pulse"
                                style={{ backgroundColor: "#16a34a" }}
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold" style={{ color: "#e8870e" }}>Human Workforce</h3>
                            <p className="text-xs text-gray-500">6 capabilities • 12 on duty</p>
                        </div>
                    </div>

                    {/* Animated health bars */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <AnimatedBar value={88} color="#2563eb" delay={200} label="Attendance" />
                        <AnimatedBar value={82} color="#16a34a" delay={400} label="Task Completion" />
                    </div>

                    <div className="space-y-0.5">
                        {humanFeatures.map((feature, idx) => (
                            <FeatureItem key={idx} icon={feature.icon} label={feature.label} index={idx} status={feature.status} />
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
        </div>
    );
}
