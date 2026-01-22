"use client";

import React from "react";
import { Bot, Plus } from "lucide-react";
import { useRobot } from "../RobotContext";
import { ORGANIZATIONS, SITES } from "../robotUtils";
import { Select } from "@/components/common/Select";

export function RobotFilters() {
    const {
        selectedOrg,
        setSelectedOrg,
        selectedSite,
        setSelectedSite,
        filteredRobots,
        setIsAddModalOpen
    } = useRobot();

    const handleOrgChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedOrg(e.target.value);
        setSelectedSite("All Sites"); // Reset site when org changes
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
                        <Bot className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
                            Robots / Fleet
                        </h1>
                        <p className="text-sm text-slate-500 mt-0.5">
                            Manage and monitor your cleaning robot fleet
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <Plus className="h-4 w-4" />
                    Add Robot
                </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <span className="text-sm font-medium text-slate-600 whitespace-nowrap">Organization:</span>
                    <div className="w-full sm:w-48">
                        <Select
                            value={selectedOrg}
                            onChange={handleOrgChange}
                            options={ORGANIZATIONS.map(org => ({ label: org, value: org }))}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <span className="text-sm font-medium text-slate-600 whitespace-nowrap">Site:</span>
                    <div className="w-full sm:w-48">
                        <Select
                            value={selectedSite}
                            onChange={(e) => setSelectedSite(e.target.value)}
                            options={(SITES[selectedOrg] || ["All Sites"]).map(site => ({ label: site, value: site }))}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 ml-auto text-sm text-slate-500">
                    <Bot className="w-4 h-4" />
                    <span>{filteredRobots.length} robots</span>
                </div>
            </div>
        </div>
    );
}
