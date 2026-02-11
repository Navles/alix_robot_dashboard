"use client";

import React from "react";
import { MapPin, Circle } from "lucide-react";

interface FloorArea {
    id: string;
    name: string;
    type: "restroom" | "office" | "common";
    x: number;
    y: number;
    width: number;
    height: number;
    washroomCode?: string;
}

interface FloorMapCanvasProps {
    areas: FloorArea[];
    onAreaClick: (area: FloorArea) => void;
    highlightedAreaCode?: string;
}

export function FloorMapCanvas({ areas, onAreaClick, highlightedAreaCode }: FloorMapCanvasProps) {
    const [hoveredArea, setHoveredArea] = React.useState<string | null>(null);

    const getAreaColor = (area: FloorArea, isHovered: boolean, isHighlighted: boolean): string => {
        if (isHighlighted) {
            if (isHovered) return "#10b981"; // green-500 (highlighted + hovered)
            return "#34d399"; // green-400 (highlighted)
        }
        if (isHovered) {
            if (area.type === "restroom") return "#3b82f6"; // blue-500
            if (area.type === "office") return "#8b5cf6"; // violet-500
            return "#6366f1"; // indigo-500
        }
        if (area.type === "restroom") return "#dbeafe"; // blue-100
        if (area.type === "office") return "#ede9fe"; // violet-100
        return "#e0e7ff"; // indigo-100
    };

    const getAreaIcon = (type: FloorArea["type"]) => {
        if (type === "restroom") return <MapPin className="w-4 h-4" />;
        return <Circle className="w-3 h-3" />;
    };

    return (
        <div className="w-full bg-slate-50 rounded-xl border border-slate-200 p-8">
            <svg
                viewBox="0 0 800 600"
                className="w-full h-auto"
                style={{ maxHeight: "600px" }}
            >
                {/* Grid background */}
                <defs>
                    <pattern
                        id="grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d="M 40 0 L 0 0 0 40"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#grid)" />

                {/* Floor areas */}
                {areas.map((area) => {
                    const isHovered = hoveredArea === area.id;
                    const isHighlighted = highlightedAreaCode && area.washroomCode === highlightedAreaCode;
                    const fillColor = getAreaColor(area, isHovered, !!isHighlighted);

                    return (
                        <g
                            key={area.id}
                            onMouseEnter={() => setHoveredArea(area.id)}
                            onMouseLeave={() => setHoveredArea(null)}
                            onClick={() => onAreaClick(area)}
                            className="cursor-pointer transition-all"
                            style={{ transformOrigin: "center" }}
                        >
                            {/* Area rectangle */}
                            <rect
                                x={area.x}
                                y={area.y}
                                width={area.width}
                                height={area.height}
                                fill={fillColor}
                                stroke={isHighlighted ? "#10b981" : (isHovered ? fillColor : "#94a3b8")}
                                strokeWidth={isHighlighted ? "4" : (isHovered ? "3" : "2")}
                                rx="8"
                                className="transition-all duration-200"
                                style={{
                                    transform: (isHovered || isHighlighted) ? "scale(1.02)" : "scale(1)",
                                }}
                            />

                            {/* Area label */}
                            <text
                                x={area.x + area.width / 2}
                                y={area.y + area.height / 2 - 8}
                                textAnchor="middle"
                                className="fill-slate-700 font-semibold text-sm pointer-events-none"
                                style={{ fontSize: "14px" }}
                            >
                                {area.name}
                            </text>

                            {/* Area type indicator */}
                            <text
                                x={area.x + area.width / 2}
                                y={area.y + area.height / 2 + 12}
                                textAnchor="middle"
                                className="fill-slate-500 text-xs pointer-events-none"
                                style={{ fontSize: "11px" }}
                            >
                                {area.type === "restroom" ? "🚻 Restroom" : area.type}
                            </text>

                            {/* Current/Highlighted indicator */}
                            {isHighlighted && (
                                <>
                                    <circle
                                        cx={area.x + area.width - 15}
                                        cy={area.y + 15}
                                        r="10"
                                        fill="#10b981"
                                        className="animate-pulse"
                                    />
                                    <text
                                        x={area.x + area.width / 2}
                                        y={area.y - 10}
                                        textAnchor="middle"
                                        className="fill-green-600 font-bold text-xs"
                                        style={{ fontSize: "10px" }}
                                    >
                                        CURRENT
                                    </text>
                                </>
                            )}

                            {/* Hover indicator */}
                            {isHovered && !isHighlighted && (
                                <circle
                                    cx={area.x + area.width - 15}
                                    cy={area.y + 15}
                                    r="8"
                                    fill="#22c55e"
                                    className="animate-pulse"
                                />
                            )}
                        </g>
                    );
                })}
            </svg>

            {/* Legend */}
            <div className="mt-6 flex items-center gap-6 justify-center">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-blue-100 border-2 border-slate-400"></div>
                    <span className="text-xs text-slate-600">Restroom</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-violet-100 border-2 border-slate-400"></div>
                    <span className="text-xs text-slate-600">Office</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-indigo-100 border-2 border-slate-400"></div>
                    <span className="text-xs text-slate-600">Common Area</span>
                </div>
            </div>

            {/* Instructions */}
            <div className="mt-4 text-center">
                <p className="text-xs text-slate-500 italic">
                    Click on any area to create a cleaning schedule
                </p>
            </div>
        </div>
    );
}

export type { FloorArea };
