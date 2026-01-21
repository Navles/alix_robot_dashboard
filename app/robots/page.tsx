"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { RobotProvider } from "./RobotContext";
import { RobotFilters } from "./components/RobotFilters";
import { RobotTable } from "./components/RobotTable";
import { RobotSchedule } from "./components/RobotSchedule";
import { RobotModals } from "./components/RobotModals";

export default function RobotsPage() {
  return (
    <RobotProvider>
      <DashboardLayout>
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Filters & Header */}
          <RobotFilters />

          {/* Table */}
          <RobotTable />

          {/* Schedule (Conditional on selection) */}
          <RobotSchedule />

          {/* Modals */}
          <RobotModals />
        </div>
      </DashboardLayout>
    </RobotProvider>
  );
}
