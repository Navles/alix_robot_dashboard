"use client";

import React, { useState } from "react";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Bot, Building2, MapPin } from "lucide-react";
import { useRobot } from "../RobotContext";
import { ORGANIZATIONS, SITES } from "../robotUtils";

export function RobotModals() {
    const {
        isAddModalOpen,
        setIsAddModalOpen,
        isSpecModalOpen,
        setIsSpecModalOpen,
        isAssignModalOpen,
        setIsAssignModalOpen,
        selectedRobot,
        assigningRobot,
        setAssigningRobot
    } = useRobot();

    // Add Robot Form State
    const [newRobotData, setNewRobotData] = useState({
        id: "",
        name: "",
        model: "Janitor Pro X500",
    });

    // Assignment Form State
    const [assignmentData, setAssignmentData] = useState({
        organization: "All Organizations",
        site: "All Sites",
    });

    const handleAddRobot = () => {
        // Logic to add robot (mock)
        console.log("Adding Robot:", newRobotData);
        setIsAddModalOpen(false);
        setNewRobotData({ id: "", name: "", model: "Janitor Pro X500" });
    };

    const handleAssignRobot = () => {
        // Logic to assign robot (mock)
        console.log("Assigning Robot:", assigningRobot?.id, "to", assignmentData);
        setIsAssignModalOpen(false);
        setAssigningRobot(null);
    };

    return (
        <>
            {/* Specifications Modal */}
            <Dialog
                isOpen={isSpecModalOpen}
                onClose={() => setIsSpecModalOpen(false)}
                title={selectedRobot ? `${selectedRobot.name} - Specifications` : "Robot Specifications"}
                maxWidth="2xl"
            >
                {selectedRobot && (
                    <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium">Model</p>
                                <p className="font-semibold text-slate-900">{selectedRobot.model}</p>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium">Serial Number</p>
                                <p className="font-semibold text-slate-900">{selectedRobot.serialNumber}</p>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium">Firmware</p>
                                <p className="font-semibold text-slate-900">{selectedRobot.firmware}</p>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium">Coverage Area</p>
                                <p className="font-semibold text-slate-900">{selectedRobot.coverageArea}</p>
                            </div>
                        </div>
                    </div>
                )}
            </Dialog>

            {/* Add Robot Modal */}
            <Dialog
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Robot"
                maxWidth="xl"
                footer={
                    <div className="flex items-center justify-end gap-3">
                        <button
                            onClick={() => setIsAddModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAddRobot}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
                        >
                            Add Robot
                        </button>
                    </div>
                }
            >
                <div className="space-y-4 py-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Robot ID *</label>
                        <Input
                            value={newRobotData.id}
                            onChange={(e) => setNewRobotData({ ...newRobotData, id: e.target.value })}
                            placeholder="e.g. R-101"
                            icon={<Bot className="h-4 w-4" />}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Robot Name *</label>
                        <Input
                            value={newRobotData.name}
                            onChange={(e) => setNewRobotData({ ...newRobotData, name: e.target.value })}
                            placeholder="e.g. CleanBot Pro Max"
                            icon={<Bot className="h-4 w-4" />}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Model</label>
                        <Select
                            value={newRobotData.model}
                            onChange={(e) => setNewRobotData({ ...newRobotData, model: e.target.value })}
                            options={[
                                { label: "Janitor Pro X500", value: "Janitor Pro X500" },
                                { label: "Janitor Ultra Z1", value: "Janitor Ultra Z1" },
                            ]}
                        />
                    </div>
                </div>
            </Dialog>

            {/* Assignment Modal (Settings) */}
            <Dialog
                isOpen={isAssignModalOpen}
                onClose={() => setIsAssignModalOpen(false)}
                title={assigningRobot ? `Assign Robot - ${assigningRobot.id}` : "Assign Robot"}
                maxWidth="xl"
                footer={
                    <div className="flex items-center justify-end gap-3">
                        <button
                            onClick={() => setIsAssignModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleAssignRobot}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
                        >
                            Assign
                        </button>
                    </div>
                }
            >
                <div className="space-y-4 py-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Organization</label>
                        <Select
                            value={assignmentData.organization}
                            onChange={(e) => setAssignmentData({ ...assignmentData, organization: e.target.value, site: "All Sites" })}
                            options={ORGANIZATIONS.map(org => ({ label: org, value: org }))}
                            icon={<Building2 className="h-4 w-4" />}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Site</label>
                        <Select
                            value={assignmentData.site}
                            onChange={(e) => setAssignmentData({ ...assignmentData, site: e.target.value })}
                            options={(SITES[assignmentData.organization] || ["All Sites"]).map(site => ({ label: site, value: site }))}
                            icon={<MapPin className="h-4 w-4" />}
                        />
                    </div>
                </div>
            </Dialog>
        </>
    );
}
