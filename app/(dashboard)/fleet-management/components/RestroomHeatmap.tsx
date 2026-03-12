"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, AlertTriangle, Info } from "lucide-react";
import { RestroomUnit } from "../types";
import { cn } from "@/lib/utils";

interface HeatSpot {
    x: number;
    y: number;
    intensity: "critical" | "high" | "medium";
    label?: string;
}

interface RestroomHeatmapProps {
    units: RestroomUnit[];
    dateRange: string;
}

export default function RestroomHeatmap({ units, dateRange }: RestroomHeatmapProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const activeUnit = units[currentIndex];

    // Simulate different heat spots based on dateRange and unit
    const heatSpots = useMemo(() => {
        const spots: HeatSpot[] = [];
        const isLongRange = dateRange.includes("30") || dateRange.includes("Quarter") || dateRange === "Custom";
        const isDaily = dateRange === "Today";

        // Deterministic spots
        if (activeUnit.type === "Male") {
            spots.push({ x: 15, y: 45, intensity: isLongRange ? "critical" : "high", label: "Sink Area" });
            spots.push({ x: 55, y: 35, intensity: isDaily ? "medium" : "high", label: "Urinals" });
            if (isLongRange) spots.push({ x: 35, y: 65, intensity: "critical", label: "Central Floor" });
        } else {
            spots.push({ x: 10, y: 40, intensity: isLongRange ? "critical" : "high", label: "Cubicles L" });
            spots.push({ x: 80, y: 50, intensity: isDaily ? "medium" : "high", label: "Sinks R" });
            if (isLongRange) spots.push({ x: 45, y: 20, intensity: "high", label: "Sanitary Bin" });
        }

        // Random-ish spots for variety
        if (isLongRange) {
            spots.push({ x: 40, y: 80, intensity: "medium", label: "Entrance" });
        }

        return spots;
    }, [activeUnit, dateRange]);

    const handleNext = () => setCurrentIndex((prev) => (prev + 1) % units.length);
    const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + units.length) % units.length);

    return (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-4 flex flex-col gap-2 shrink-0">
                <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[9px] font-bold rounded-full uppercase tracking-wider">
                        Floor {activeUnit.floor}
                    </span>
                    <span className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-bold rounded-full uppercase tracking-wider">
                        {activeUnit.type} Unit
                    </span>
                </div>
                
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xs font-black text-gray-900 uppercase tracking-tight">Heatmap — {activeUnit.name}</h3>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-between py-2 px-3 bg-red-50/30 rounded-xl border border-red-100/30">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <span className="text-[9px] font-bold text-gray-700">Critical</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-orange-500" />
                            <span className="text-[9px] font-bold text-gray-700">High</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                            <span className="text-[9px] font-bold text-gray-700">SLA Risks</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                            <span className="text-[8px] text-gray-400 font-bold">L</span>
                            <div className="w-16 h-1 bg-gradient-to-r from-red-200 to-red-600 rounded-full" />
                            <span className="text-[8px] text-gray-400 font-bold">H</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Area */}
            <div className="relative flex-1 min-h-[300px] bg-slate-50 m-4 mb-2 rounded-2xl border border-gray-100 overflow-hidden group">
                <Image
                    src={activeUnit.image || "/public-restrooms.png"}
                    alt="Restroom Floor Plan"
                    fill
                    className="object-contain opacity-80"
                />

                {/* Heat Spots */}
                <div className="absolute inset-0 pointer-events-none">
                    {heatSpots.map((spot, idx) => (
                        <div
                            key={idx}
                            className="absolute -translate-x-1/2 -translate-y-1/2"
                            style={{ 
                                left: `${spot.x}%`, 
                                top: `${spot.y}%`,
                            }}
                        >
                            {/* Blur circle */}
                            <div 
                                className={cn(
                                    "rounded-full blur-2xl opacity-60 transition-all duration-1000",
                                    spot.intensity === "critical" ? "w-24 h-24 bg-red-500" :
                                    spot.intensity === "high" ? "w-20 h-20 bg-orange-500" :
                                    "w-16 h-16 bg-yellow-500"
                                )}
                            />
                            {/* Inner core */}
                            <div 
                                className={cn(
                                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md opacity-80",
                                    spot.intensity === "critical" ? "w-8 h-8 bg-red-600" :
                                    spot.intensity === "high" ? "w-6 h-6 bg-orange-600" :
                                    "w-4 h-4 bg-yellow-600"
                                )}
                            />
                            {/* Label & Icon */}
                            {spot.label && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                                    <div className={cn(
                                        "w-6 h-6 rounded-lg flex items-center justify-center border-2 border-white shadow-lg",
                                        spot.intensity === "critical" ? "bg-red-500" :
                                        spot.intensity === "high" ? "bg-orange-500" :
                                        "bg-yellow-500"
                                    )}>
                                        <AlertTriangle className="w-3 h-3 text-white" />
                                    </div>
                                    <div className="mt-2 px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg border border-white/20 shadow-xl border-dashed border-red-400">
                                        <span className="text-[8px] font-bold text-gray-900 whitespace-nowrap uppercase tracking-wider">
                                            {spot.label}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <button 
                    onClick={handlePrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
                >
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>
                <button 
                    onClick={handleNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
                >
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
            </div>

            {/* Pagination Dots */}
            <div className="p-4 flex justify-center gap-1 pt-0">
                {units.map((_, idx) => (
                    <div 
                        key={idx}
                        className={cn(
                            "h-1.5 rounded-full transition-all duration-300",
                            idx === currentIndex ? "w-6 bg-orange-500" : "w-1.5 bg-gray-200"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
