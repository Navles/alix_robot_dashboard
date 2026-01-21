"use client";

import React from "react";
import { useRobot } from "../RobotContext";
import { CheckCircle2, Clock } from "lucide-react";

export function RobotSchedule() {
    const { selectedRobot } = useRobot();

    if (!selectedRobot) return null;

    return (
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Today's Schedule - {selectedRobot.id}</h3>
                <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                    {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle2 className="w-5 h-5" />
                        <h4 className="font-semibold text-sm uppercase tracking-wider">Completed</h4>
                    </div>
                    <div className="space-y-3">
                        {[
                            { time: "09:00", task: "Lobby cleaning" },
                            { time: "11:00", task: "Office A cleaning" },
                            { time: "14:00", task: "Cafeteria cleaning" },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-green-50/50 rounded-lg border border-green-100/50">
                                <span className="text-xs font-bold text-green-700 whitespace-nowrap">{item.time}</span>
                                <span className="text-sm text-slate-700">{item.task}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-blue-600">
                        <Clock className="w-5 h-5" />
                        <h4 className="font-semibold text-sm uppercase tracking-wider">Upcoming</h4>
                    </div>
                    <div className="space-y-3">
                        {[
                            { time: "16:00", task: "Conference Room" },
                            { time: "18:00", task: "Evening Lobby" },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-100/50">
                                <span className="text-xs font-bold text-blue-700 whitespace-nowrap">{item.time}</span>
                                <span className="text-sm text-slate-700">{item.task}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
