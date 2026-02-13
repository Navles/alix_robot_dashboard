"use client";

import React, { useState } from "react";
import { List, Grid3x3, Bot, Battery, MapPin, Calendar } from "lucide-react";
import { ScheduleProvider, useSchedule } from "./ScheduleContext";
import { ScheduleFilters } from "./components/ScheduleFilters";
import { ScheduleTable } from "./components/ScheduleTable";
import { ScheduleModals } from "./components/ScheduleModals";
import { Robot, MOCK_ROBOTS, getStatusConfig, getBatteryColor, canScheduleJob } from "../robots/robotUtils";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

type ViewMode = "create" | "list";

// ─── Robot Selection Grid ───
function RobotGrid({ onSelect }: { onSelect: (robot: Robot) => void }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {MOCK_ROBOTS.map((robot, index) => {
                const statusConfig = getStatusConfig(robot.status);
                const schedulable = canScheduleJob(robot);
                return (
                    <motion.div
                        key={robot.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                        <button
                            onClick={() => onSelect(robot)}
                            className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 group cursor-pointer ${schedulable
                                ? "border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg"
                                : "border-amber-200 bg-amber-50/30 hover:border-amber-300 hover:shadow-lg"
                                }`}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                                    <Bot className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className={`w-2 h-2 rounded-full ${statusConfig.dotColor}`} />
                                    <span className={`text-xs font-semibold ${statusConfig.color}`}>{statusConfig.label}</span>
                                </div>
                            </div>

                            {/* Info */}
                            <h3 className="font-semibold text-slate-900 text-sm">{robot.name}</h3>
                            <p className="text-xs text-slate-400 mb-3">{robot.id}</p>

                            {/* Metadata */}
                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Battery className={`w-3.5 h-3.5 ${getBatteryColor(robot.battery)}`} />
                                    <span className="font-medium">{robot.battery}%</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{robot.location}</span>
                                </div>
                            </div>

                            {!schedulable && (
                                <div className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                                    <Calendar className="w-3 h-3" />
                                    Schedule only
                                </div>
                            )}
                        </button>
                    </motion.div>
                );
            })}
        </div>
    );
}

// ─── Main Page Content ───
function SchedulesPageContent() {
    const [viewMode, setViewMode] = useState<ViewMode>("create");
    const router = useRouter();

    const { schedules } = useSchedule();

    const handleRobotSelect = (robot: Robot) => {
        router.push(`/schedules/create-job?robotId=${robot.id}`);
    };

    const handleToggleView = () => {
        if (viewMode === "create") {
            setViewMode("list");
        } else {
            setViewMode("create");
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        {viewMode === "create" ? "Create Schedule" : "All Schedules"}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        {viewMode === "create"
                            ? "Select a robot to start creating a cleaning job"
                            : `Manage your ${schedules.length} existing cleaning schedules`}
                    </p>
                </div>

                <button
                    onClick={handleToggleView}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 font-semibold"
                >
                    {viewMode === "create" ? (
                        <>
                            <List className="w-5 h-5" />
                            View All Schedules ({schedules.length})
                        </>
                    ) : (
                        <>
                            <Grid3x3 className="w-5 h-5" />
                            Create New Schedule
                        </>
                    )}
                </button>
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
                {viewMode === "create" ? (
                    <motion.div
                        key="create"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <RobotGrid onSelect={handleRobotSelect} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ScheduleFilters />
                        <div className="mt-4">
                            <ScheduleTable />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modals */}
            <ScheduleModals />
        </div>
    );
}

export default function SchedulesPage() {
    return (
        <ScheduleProvider>
            <SchedulesPageContent />
        </ScheduleProvider>
    );
}
