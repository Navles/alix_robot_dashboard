"use client";

import React, { useState, useEffect } from "react";
import { List, Grid3x3 } from "lucide-react";
import { ScheduleProvider, useSchedule } from "./ScheduleContext";
import { ScheduleFilters } from "./components/ScheduleFilters";
import { ScheduleTable } from "./components/ScheduleTable";
import { ScheduleModals } from "./components/ScheduleModals";
import { RobotSelectionView } from "./components/RobotSelectionView";
import { FloorMapView } from "./components/FloorMapView";
import { Robot, MOCK_ROBOTS } from "../robots/robotUtils";
import { FloorArea } from "./components/FloorMapCanvas";

type ViewMode = "create" | "list";
type CreateView = "robot-selection" | "floor-map";

function SchedulesPageContent() {
    const [viewMode, setViewMode] = useState<ViewMode>("create");
    const [createView, setCreateView] = useState<CreateView>("robot-selection");
    const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
    const [isEditingViaMap, setIsEditingViaMap] = useState(false);

    const { setIsAddModalOpen, setPrefilledScheduleData, setEditingSchedule, editingSchedule, schedules } = useSchedule();

    // When editingSchedule is set, switch to map view
    useEffect(() => {
        if (editingSchedule && !isEditingViaMap) {
            // Find the robot for this schedule
            const robot = MOCK_ROBOTS.find(r => r.id === editingSchedule.robotId);
            if (robot) {
                setIsEditingViaMap(true);
                setSelectedRobot(robot);
                setViewMode("create");
                setCreateView("floor-map");
            }
        }
    }, [editingSchedule, isEditingViaMap]);

    const handleRobotSelect = (robot: Robot) => {
        setSelectedRobot(robot);
        setCreateView("floor-map");
    };

    const handleBackToRobots = () => {
        // If we're editing, go back to table view
        if (isEditingViaMap) {
            setIsEditingViaMap(false);
            setEditingSchedule(null);
            setViewMode("list");
            setSelectedRobot(null);
            setCreateView("robot-selection");
        } else {
            setSelectedRobot(null);
            setCreateView("robot-selection");
        }
    };

    const handleAreaSelect = (area: FloorArea, robot: Robot) => {
        const locationName = "Selected Location"; // Would come from API

        if (isEditingViaMap && editingSchedule) {
            // Editing mode - merge with existing schedule data
            setPrefilledScheduleData({
                ...editingSchedule,
                robotId: robot.id,
                robotName: robot.name,
                location: locationName,
                floor: `Floor ${area.id.split("-")[0] || "1"}`,
                restroom: area.name,
                washroomCode: area.washroomCode,
            });
            setIsEditingViaMap(false);
        } else {
            // Create mode - only location data
            setPrefilledScheduleData({
                robotId: robot.id,
                robotName: robot.name,
                location: locationName,
                floor: `Floor ${area.id.split("-")[0] || "1"}`,
                restroom: area.name,
                washroomCode: area.washroomCode,
            });
        }

        // Open the modal
        setIsAddModalOpen(true);

        // Reset states
        setSelectedRobot(null);
        setCreateView("robot-selection");
    };

    const handleToggleView = () => {
        if (viewMode === "create") {
            setViewMode("list");
            setIsEditingViaMap(false);
            setEditingSchedule(null);
        } else {
            setViewMode("create");
            setCreateView("robot-selection");
            setSelectedRobot(null);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header with Toggle Button */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        {viewMode === "create" ? (isEditingViaMap ? "Edit Schedule" : "Create Schedule") : "All Schedules"}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        {viewMode === "create"
                            ? isEditingViaMap
                                ? "Update location on map or keep current selection"
                                : "Select a robot and location to create a new cleaning schedule"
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

            {/* Content Based on View Mode */}
            {viewMode === "create" ? (
                <>
                    {createView === "robot-selection" && (
                        <RobotSelectionView onRobotSelect={handleRobotSelect} />
                    )}
                    {createView === "floor-map" && selectedRobot && (
                        <FloorMapView
                            selectedRobot={selectedRobot}
                            onBack={handleBackToRobots}
                            onAreaSelect={handleAreaSelect}
                            editingSchedule={isEditingViaMap && editingSchedule ? editingSchedule : undefined}
                        />
                    )}
                </>
            ) : (
                <>
                    <ScheduleFilters />
                    <ScheduleTable />
                </>
            )}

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
