"use client";

import React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    Shield,
    MonitorDot,
    Building,
    Truck,
    BarChart3,
    GitCompareArrows,
} from "lucide-react";
import SLAPolicyFramework from "./components/SLAPolicyFramework";
import OperationsCommandCenter from "./components/OperationsCommandCenter";
import RestroomDigitalTwin from "./components/RestroomDigitalTwin";
import FleetDeviceManagement from "./components/FleetDeviceManagement";
import AnalyticsPerformanceReporting from "./components/AnalyticsPerformanceReporting";
import TaskOrchestration from "./components/TaskOrchestration";

const tabs = [
    {
        id: "command-center",
        label: "Command Center",
        icon: MonitorDot,
        component: OperationsCommandCenter,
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
    {
        id: "sla-policy",
        label: "SLA & Policy",
        icon: Shield,
        component: SLAPolicyFramework,
    },
];

export default function FleetManagementPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const activeTab = searchParams.get("tab") || "command-center";

    const ActiveComponent =
        tabs.find((t) => t.id === activeTab)?.component ?? OperationsCommandCenter;

    const currentTabLabel = tabs.find(t => t.id === activeTab)?.label || "Command Center";
    const currentTabIcon = tabs.find(t => t.id === activeTab)?.icon;
    const Icon = currentTabIcon;

    const handleTabChange = (tabId: string) => {
        router.push(`/fleet-management?tab=${tabId}`);
    };

    return (
        <div className="w-full min-h-screen p-2">
            <div className="max-w-7xl mx-auto space-y-3">
                {/* Page Header */}
                <div className="flex items-center justify-between flex-wrap gap-4 ">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-blue-500/5 border border-blue-500/10 backdrop-blur-xl">
                            {Icon && <Icon className="w-6 h-6 text-blue-600" />}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                                {currentTabLabel}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Fleet Management
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tab Content */}
                <div
                    key={activeTab}
                    className="mt-2"
                    style={{ animation: "fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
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
