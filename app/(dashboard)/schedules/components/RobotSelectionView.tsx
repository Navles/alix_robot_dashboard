"use client";

import React from "react";
import { Bot, Battery, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Robot, MOCK_ROBOTS, getBatteryColor } from "../../robots/robotUtils";
import { Badge } from "@/components/common/Badge";

interface RobotSelectionViewProps {
    onRobotSelect: (robot: Robot) => void;
}

export function RobotSelectionView({ onRobotSelect }: RobotSelectionViewProps) {
    const getStatusVariant = (status: Robot["status"]): "primary" | "warning" | "error" | "neutral" => {
        if (status === "online") return "primary";
        if (status === "warning") return "warning";
        if (status === "offline") return "error";
        return "neutral";
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Select a Robot</h2>
                <p className="text-sm text-slate-500">Choose a robot to create a new cleaning schedule</p>
            </div>

            {/* Robot Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_ROBOTS.map((robot) => (
                    <button
                        key={robot.id}
                        onClick={() => onRobotSelect(robot)}
                        className="group relative bg-white rounded-xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        {/* Status Indicator */}
                        <div className="absolute top-4 right-4">
                            <Badge variant={getStatusVariant(robot.status)}>
                                {robot.status.toUpperCase()}
                            </Badge>
                        </div>

                        {/* Robot Icon & Info */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-6 h-6 text-blue-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-slate-900 text-lg truncate">
                                        {robot.name}
                                    </h3>
                                    <p className="text-sm text-slate-500">{robot.id}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-2">
                                {/* Battery */}
                                <div className="flex items-center gap-2">
                                    <Battery className={`w-4 h-4 ${getBatteryColor(robot.battery)}`} />
                                    <span className="text-sm font-medium text-slate-700">
                                        {robot.battery}% Battery
                                    </span>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm text-slate-600 truncate">{robot.location}</span>
                                </div>

                                {/* Last Maintenance */}
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm text-slate-600">
                                        Maintained: {new Date(robot.lastMaintenance).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <div className="pt-2 border-t border-slate-100">
                                <div className="flex items-center justify-between text-blue-600 group-hover:text-blue-700 transition-colors">
                                    <span className="text-sm font-semibold">Schedule Task</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
