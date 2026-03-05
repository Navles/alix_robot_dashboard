"use client";

import React from "react";
import Image from "next/image";
import {
    CheckCircle2,
    Clock,
    Users,
    Bot,
    Wind,
    AlertCircle
} from "lucide-react";

interface Zone {
    id: string;
    name: string;
    x: number;
    y: number;
    w: number;
    h: number;
    status: "cleaned" | "cleaning" | "pending";
    assignedTo?: "robot" | "human";
    assigneeId?: string;
    type: "Male" | "Female" | "Special";
}

interface RestroomOverlayProps {
    zones: Zone[];
    robotRoute?: { x: number; y: number }[];
    heatmapMode?: boolean;
    onZoneClick?: (zone: Zone) => void;
}

export default function RestroomOverlay({ zones, robotRoute = [], heatmapMode = false, onZoneClick }: RestroomOverlayProps) {
    return (
        <div className="flex flex-col gap-4 h-full w-full">
            {/* Map Container */}
            <div className="relative w-full flex-1 min-h-[400px] bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group/map">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/public-restrooms.png"
                        alt="Restroom Floor Plan"
                        fill
                        className="object-contain opacity-60 contrast-125"
                        priority
                    />
                </div>

                {/* SVG Layer for Routes */}
                {!heatmapMode && (
                    <svg className="absolute inset-0 z-10 w-full h-full pointer-events-none">
                        {robotRoute.length > 1 && (
                            <path
                                d={`M ${robotRoute.map(p => `${p.x}% ${p.y}%`).join(' L ')}`}
                                fill="none"
                                stroke="#f59e0b"
                                strokeWidth="2"
                                strokeDasharray="4,4"
                                className="opacity-40"
                            />
                        )}
                    </svg>
                )}

                {/* Overlays */}
                {!heatmapMode && (
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        {zones.map((zone) => (
                            <div
                                key={zone.id}
                                className="absolute transition-all duration-1000"
                                style={{
                                    left: `${zone.x}%`,
                                    top: `${zone.y}%`,
                                    width: `${zone.w}%`,
                                    height: `${zone.h}%`,
                                }}
                            >
                                {/* Area Tint / Fade */}
                                <div
                                    className={`absolute inset-0 rounded-lg transition-all duration-1000 ${zone.status === 'cleaned' ? 'bg-gradient-to-br from-green-500/15 to-green-500/5 backdrop-blur-[0.5px] border border-green-500/10' :
                                        zone.status === 'cleaning' ? 'bg-gradient-to-br from-amber-500/40 to-amber-500/10 backdrop-blur-[1px] border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2),inset_0_0_10px_rgba(255,255,255,0.2)]' :
                                            'bg-transparent'
                                        }`}
                                />

                                {/* Status Marker / Assignee Icon */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    {zone.assignedTo && (
                                        <div
                                            className="relative flex flex-col items-center justify-center gap-1.5 scale-110 pointer-events-auto cursor-pointer"
                                            onClick={(e) => { e.stopPropagation(); onZoneClick?.(zone); }}
                                            title={`Click to view cleaning details — ${zone.assigneeId || zone.assignedTo}`}
                                        >
                                            <div className={`absolute w-14 h-14 rounded-full animate-ping ${zone.status === 'cleaning' ? 'bg-amber-500/30' : 'bg-green-500/15'
                                                }`} />
                                            <div className={`relative w-9 h-9 bg-white rounded-xl shadow-2xl flex items-center justify-center border-2 animate-bounce ${zone.status === 'cleaning' ? 'border-amber-400' : 'border-green-300'
                                                }`}>
                                                {zone.assignedTo === 'robot' ? (
                                                    <Bot className={`w-5.5 h-5.5 ${zone.status === 'cleaning' ? 'text-amber-500' : 'text-green-600'}`} />
                                                ) : (
                                                    <Users className={`w-5.5 h-5.5 ${zone.status === 'cleaning' ? 'text-blue-500' : 'text-emerald-600'}`} />
                                                )}
                                            </div>
                                            {/* Dynamic ID Label */}
                                            <div className="relative z-30 px-2 py-0.5 bg-slate-900 shadow-2xl rounded-md border border-white/20">
                                                <span className="text-[10px] font-black text-white tracking-widest leading-none">
                                                    {zone.assigneeId || (zone.assignedTo === 'robot' ? 'B-01' : 'S-01')}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Cleaned Checkmark — clickable */}
                                    {zone.status === 'cleaned' && (
                                        <div
                                            className={`absolute flex items-center justify-center transition-all duration-500 pointer-events-auto cursor-pointer ${zone.assignedTo ? 'bottom-0 right-0' : 'inset-0'}`}
                                            onClick={(e) => { e.stopPropagation(); onZoneClick?.(zone); }}
                                            title={`Click to view cleaning details — ${zone.name}`}
                                        >
                                            <div className={`bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all ${zone.assignedTo ? 'w-5 h-5' : 'w-7 h-7'}`}>
                                                <CheckCircle2 className={`${zone.assignedTo ? 'w-3 h-3' : 'w-4 h-4'} text-green-500`} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Zone Matrix Tags — hidden in heatmap mode */}
            {!heatmapMode && (
                <div className="flex flex-wrap gap-2 px-1 justify-center">
                    {zones.map(z => (
                        <div key={z.id} className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest border transition-all ${z.status === 'cleaned' ? 'bg-green-50 text-green-700 border-green-100' :
                            z.status === 'cleaning' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                'bg-slate-50 text-slate-400 border-slate-100'
                            }`}>
                            {z.name}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
