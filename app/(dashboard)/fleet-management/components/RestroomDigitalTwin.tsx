"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    CheckCircle2,
    Clock,
    Bot,
    Wrench,
    AlertTriangle,
    HandHelping,
    MessageSquare,
    Droplets,
    Scroll,
    Trash2,
    Sparkles,
    RefreshCw,
    TrendingUp,
    Activity,
} from "lucide-react";

/* ─── ANIMATED CIRCULAR PROGRESS ─── */
function AnimatedCircularProgress({
    value,
    size = 64,
    strokeWidth = 5,
    color = "#e8870e",
    delay = 0,
    label,
}: {
    value: number;
    size?: number;
    strokeWidth?: number;
    color?: string;
    delay?: number;
    label?: string;
}) {
    const [animatedValue, setAnimatedValue] = useState(0);
    const [displayNum, setDisplayNum] = useState(0);
    const hasAnimated = useRef(false);

    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (animatedValue / 100) * circumference;

    useEffect(() => {
        if (hasAnimated.current) return;
        const timer = setTimeout(() => {
            hasAnimated.current = true;
            const steps = 50;
            const increment = value / steps;
            let current = 0;
            const interval = setInterval(() => {
                current += increment;
                if (current >= value) {
                    setAnimatedValue(value);
                    setDisplayNum(value);
                    clearInterval(interval);
                } else {
                    setAnimatedValue(Math.round(current));
                    setDisplayNum(Math.round(current));
                }
            }, 20);
        }, delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    // Choose glow color intensity based on value
    const glowOpacity = animatedValue > 70 ? 0.3 : animatedValue > 40 ? 0.2 : 0.15;

    return (
        <div className="relative flex flex-col items-center gap-1" style={{ width: size }}>
            <div
                className="relative transition-all duration-500"
                style={{
                    width: size,
                    height: size,
                    filter: animatedValue === value ? `drop-shadow(0 0 6px ${color}${Math.round(glowOpacity * 255).toString(16).padStart(2, "0")})` : "none",
                }}
            >
                <svg width={size} height={size} className="-rotate-90">
                    {/* Background track */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                    />
                    {/* Animated fill arc */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        style={{
                            transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                    />
                    {/* Trailing glow dot at end of arc */}
                    {animatedValue > 0 && (
                        <circle
                            cx={size / 2 + radius * Math.cos(((animatedValue / 100) * 360 - 90) * (Math.PI / 180))}
                            cy={size / 2 + radius * Math.sin(((animatedValue / 100) * 360 - 90) * (Math.PI / 180))}
                            r={strokeWidth / 2 + 1}
                            fill={color}
                            opacity={0.6}
                            style={{
                                transition: "all 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                                filter: `blur(1px)`,
                            }}
                        />
                    )}
                </svg>
                {/* Center number */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span
                        className="font-black text-sm"
                        style={{ color }}
                    >
                        {displayNum}%
                    </span>
                </div>
            </div>
            {label && (
                <span className="text-[10px] text-gray-500 text-center leading-tight">
                    {label}
                </span>
            )}
        </div>
    );
}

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
        const timer = setTimeout(() => {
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
        return () => clearTimeout(timer);
    }, [target, delay]);

    return (
        <span className="text-lg font-black" style={{ color }}>
            {count}
            {suffix}
        </span>
    );
}

/* ─── PULSE DOT ─── */
function PulseDot({ color = "#16a34a", size = 8, delay = 0 }: { color?: string; size?: number; delay?: number }) {
    return (
        <span className="relative inline-flex" style={{ width: size, height: size }}>
            <span
                className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping"
                style={{ backgroundColor: color, animationDelay: `${delay}ms`, animationDuration: "1.5s" }}
            />
            <span
                className="relative inline-flex rounded-full"
                style={{ width: size, height: size, backgroundColor: color }}
            />
        </span>
    );
}

/* ─── DECORATIVE CORNER ─── */
function CornerAccent({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
    const styles: Record<string, string> = {
        tl: "top-0 left-0",
        tr: "top-0 right-0 rotate-90",
        bl: "bottom-0 left-0 -rotate-90",
        br: "bottom-0 right-0 rotate-180",
    };

    return (
        <div className={`absolute ${styles[position]} w-6 h-6 pointer-events-none`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M2 2 L2 12 M2 2 L12 2" stroke="#d4940a" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </div>
    );
}

/* ─── STAGGERED ENTRY CARD ─── */
function TwinCard({
    children,
    className = "",
    index = 0,
}: {
    children: React.ReactNode;
    className?: string;
    index?: number;
}) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), index * 150);
        return () => clearTimeout(timer);
    }, [index]);

    return (
        <div
            className={`relative bg-white rounded-xl p-5 transition-all duration-500 hover:shadow-lg group ${className}`}
            style={{
                border: "1px solid #e5e7eb",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
            }}
        >
            <CornerAccent position="tl" />
            <CornerAccent position="tr" />
            <CornerAccent position="bl" />
            <CornerAccent position="br" />
            {children}
        </div>
    );
}

/* ─── LIVE INDICATOR BAR ─── */
function LiveIndicatorBar({ value, max, color, label }: { value: number; max: number; color: string; label: string }) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setWidth((value / max) * 100), 300);
        return () => clearTimeout(timer);
    }, [value, max]);

    return (
        <div>
            <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">{label}</span>
                <span className="text-xs font-bold" style={{ color }}>{value}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${width}%`,
                        backgroundColor: color,
                        transition: "width 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                />
            </div>
        </div>
    );
}

/* ─── MAIN EXPORT ─── */
export default function RestroomDigitalTwin() {
    const [cleaningRequested, setCleaningRequested] = useState(false);
    const [lastServicedAgo, setLastServicedAgo] = useState(0);

    // Simulated live timer since last serviced
    useEffect(() => {
        const t = setInterval(() => setLastServicedAgo((p) => p + 1), 60000);
        return () => clearInterval(t);
    }, []);

    const handleRequestCleaning = () => {
        setCleaningRequested(true);
        setTimeout(() => setCleaningRequested(false), 3000);
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#1a5c2e" }}>
                    Restroom Digital Twin and Detail
                </h2>
                <div className="flex items-center justify-center gap-2 mt-2">
                    <PulseDot color="#16a34a" />
                    <span className="text-xs text-gray-500">Live monitoring active</span>
                </div>
            </div>

            <div className="relative">
                {/* Side pulsing dots */}
                <div className="absolute -left-2 top-0 bottom-0 flex flex-col justify-around">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <PulseDot key={i} color="#d4940a" size={6} delay={i * 300} />
                    ))}
                </div>
                <div className="absolute -right-2 top-0 bottom-0 flex flex-col justify-around">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <PulseDot key={i} color="#d4940a" size={6} delay={i * 300 + 150} />
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
                    {/* Current Status */}
                    <TwinCard index={0}>
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#dcfce7" }}>
                                <CheckCircle2 className="w-4 h-4" style={{ color: "#16a34a" }} />
                            </div>
                            Current Status
                            <PulseDot color="#16a34a" size={6} delay={0} />
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4" style={{ color: "#16a34a" }} />
                                    <span className="text-sm font-medium text-gray-800">Cleanliness score</span>
                                </div>
                                <AnimatedCircularProgress value={85} color="#16a34a" delay={200} />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Activity className="w-4 h-4" style={{ color: "#2563eb" }} />
                                    <span className="text-sm font-medium text-gray-800">Air quality</span>
                                </div>
                                <AnimatedCircularProgress value={92} color="#2563eb" delay={400} />
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                                <Clock className="w-4 h-4" style={{ color: "#e8870e" }} />
                                <span className="text-sm text-gray-700">
                                    Last serviced{" "}
                                    <span className="font-semibold text-gray-900">
                                        10:30 AM
                                    </span>
                                    <span className="text-xs text-gray-400 ml-1">
                                        ({lastServicedAgo}m ago)
                                    </span>
                                </span>
                            </div>
                        </div>
                    </TwinCard>

                    {/* Upcoming Tasks */}
                    <TwinCard index={1}>
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#fef3e2" }}>
                                <Clock className="w-4 h-4" style={{ color: "#e8870e" }} />
                            </div>
                            Upcoming Tasks
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100 transition-all duration-300 hover:border-orange-300 hover:shadow-sm cursor-pointer">
                                <Bot className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "#e8870e" }} />
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-gray-800">ALIX scheduled cleaning</p>
                                    <p className="text-xs text-gray-500">12:00 PM Today</p>
                                </div>
                                <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-full">
                                    <PulseDot color="#e8870e" size={5} />
                                    <span className="text-[10px] font-bold text-orange-600">NEXT</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg transition-all duration-300 hover:bg-gray-100 cursor-pointer">
                                <Wrench className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "#6b7280" }} />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-700">Human maintenance tasks</p>
                                    <p className="text-xs text-gray-500">Check plumbing, refill supplies</p>
                                </div>
                                <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                                    2:00 PM
                                </span>
                            </div>
                            {/* Countdown */}
                            <div className="bg-green-50 rounded-lg p-2 flex items-center justify-between">
                                <span className="text-xs text-green-700 font-medium">Next cleaning in</span>
                                <div className="flex items-center gap-1">
                                    <AnimatedCounter target={1} suffix="h" color="#16a34a" delay={200} />
                                    <span className="text-xs text-gray-400">:</span>
                                    <AnimatedCounter target={28} suffix="m" color="#16a34a" delay={400} />
                                </div>
                            </div>
                        </div>
                    </TwinCard>

                    {/* Incident Log */}
                    <TwinCard index={2}>
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#fee2e2" }}>
                                <AlertTriangle className="w-4 h-4" style={{ color: "#dc2626" }} />
                            </div>
                            Incident Log
                            <span className="ml-auto text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">
                                1 Active
                            </span>
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                                <Droplets className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500" />
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-red-800">Spillage reports</p>
                                    <p className="text-xs text-red-600">1 active report, stall 2</p>
                                </div>
                                <PulseDot color="#dc2626" size={6} />
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <HandHelping className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#16a34a" }} />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-700">Tissue pickup requests</p>
                                    <p className="text-xs text-gray-500">No requests</p>
                                </div>
                                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#16a34a" }} />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-700">Complaint history</p>
                                    <p className="text-xs text-gray-500">Low soap reported (resolved)</p>
                                </div>
                                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                            </div>
                        </div>
                    </TwinCard>

                    {/* Supply Status */}
                    <TwinCard index={3}>
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#fef3e2" }}>
                                <Scroll className="w-4 h-4" style={{ color: "#e8870e" }} />
                            </div>
                            Supply Status
                        </h3>
                        {/* Circular gauges row */}
                        <div className="flex items-center justify-around mb-4">
                            <AnimatedCircularProgress value={60} color="#e8870e" delay={300} label="Soap" />
                            <AnimatedCircularProgress value={75} color="#16a34a" delay={500} label="Paper" />
                            <AnimatedCircularProgress value={40} color="#dc2626" delay={700} label="Bin" />
                        </div>
                        {/* Bar indicators */}
                        <div className="space-y-3">
                            <LiveIndicatorBar value={60} max={100} color="#e8870e" label="Soap levels" />
                            <LiveIndicatorBar value={75} max={100} color="#16a34a" label="Paper inventory" />
                            <LiveIndicatorBar value={40} max={100} color="#dc2626" label="Sanitary bin capacity" />
                        </div>
                    </TwinCard>
                </div>
            </div>

            {/* Overall Health Score */}
            <div className="flex justify-center">
                <div
                    className="bg-white rounded-2xl p-6 flex items-center gap-8 shadow-md transition-all duration-300 hover:shadow-lg"
                    style={{ border: "1px solid #e5e7eb" }}
                >
                    <AnimatedCircularProgress value={78} size={80} strokeWidth={6} color="#1a5c2e" delay={600} />
                    <div>
                        <p className="text-lg font-bold text-gray-900">Overall Restroom Health</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Composite of cleanliness, supply levels, and incident status
                        </p>
                        <div className="flex items-center gap-1 mt-1.5">
                            <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-xs font-semibold text-green-600">+3% from yesterday</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Request Cleaning Now Button */}
            <div className="flex justify-center pt-2">
                <button
                    onClick={handleRequestCleaning}
                    disabled={cleaningRequested}
                    className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-bold text-sm shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 disabled:opacity-70 disabled:scale-100"
                    style={{
                        background: cleaningRequested
                            ? "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)"
                            : "linear-gradient(135deg, #1a5c2e 0%, #2d8a4e 100%)",
                    }}
                >
                    {cleaningRequested ? (
                        <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Cleaning Requested!
                        </>
                    ) : (
                        <>
                            <Sparkles className="w-4 h-4" />
                            Request Cleaning Now
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
