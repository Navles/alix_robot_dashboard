"use client";

import React, { useState } from "react";
import {
    Shield,
    MonitorDot,
    LayoutPanelLeft,
    Building,
    Truck,
    Cpu,
    BarChart3,
    GitCompareArrows,
} from "lucide-react";
import SLAPolicyFramework from "./components/SLAPolicyFramework";
import OperationsCommandCenter from "./components/OperationsCommandCenter";
import PlanningBoardDispatcher from "./components/PlanningBoardDispatcher";
import RestroomDigitalTwin from "./components/RestroomDigitalTwin";
import FleetDeviceManagement from "./components/FleetDeviceManagement";
import AutomationOptimizationLogic from "./components/AutomationOptimizationLogic";
import AnalyticsPerformanceReporting from "./components/AnalyticsPerformanceReporting";
import TaskOrchestration from "./components/TaskOrchestration";

const tabs = [
    {
        id: "sla-policy",
        label: "SLA & Policy",
        icon: Shield,
        component: SLAPolicyFramework,
    },
    {
        id: "operations",
        label: "Command Center",
        icon: MonitorDot,
        component: OperationsCommandCenter,
    },
    {
        id: "planning",
        label: "Planning Board",
        icon: LayoutPanelLeft,
        component: PlanningBoardDispatcher,
    },
    {
        id: "digital-twin",
        label: "Digital Twin",
        icon: Building,
        component: RestroomDigitalTwin,
    },
    {
        id: "fleet-device",
        label: "Fleet & Device",
        icon: Truck,
        component: FleetDeviceManagement,
    },
    {
        id: "automation",
        label: "Automation Logic",
        icon: Cpu,
        component: AutomationOptimizationLogic,
    },
    {
        id: "analytics",
        label: "Analytics",
        icon: BarChart3,
        component: AnalyticsPerformanceReporting,
    },
    {
        id: "orchestration",
        label: "Task Orchestration",
        icon: GitCompareArrows,
        component: TaskOrchestration,
    },
];

export default function FleetManagementPage() {
    const [activeTab, setActiveTab] = useState("sla-policy");

    const ActiveComponent =
        tabs.find((t) => t.id === activeTab)?.component ?? SLAPolicyFramework;

    return (
        <div className="w-full min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Fleet Management
                        </h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Manage your robot fleet, workforce, SLA policies, and operational
                            planning
                        </p>
                    </div>
                    {/* Live status indicator */}
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-medium text-gray-600">
                            System Online
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">
                            Last sync: just now
                        </span>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div
                    className="bg-white rounded-xl p-1.5 flex gap-1 overflow-x-auto"
                    style={{ border: "1px solid #e5e7eb" }}
                >
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0"
                                style={{
                                    backgroundColor: isActive ? "#1a5c2e" : "transparent",
                                    color: isActive ? "#ffffff" : "#6b7280",
                                    boxShadow: isActive
                                        ? "0 2px 8px rgba(26, 92, 46, 0.25)"
                                        : "none",
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = "#f3f4f6";
                                        e.currentTarget.style.color = "#1a5c2e";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = "transparent";
                                        e.currentTarget.style.color = "#6b7280";
                                    }
                                }}
                            >
                                <Icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Tab Content */}
                <div
                    key={activeTab}
                    style={{ animation: "fadeIn 0.3s ease" }}
                >
                    <ActiveComponent />
                </div>
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}
