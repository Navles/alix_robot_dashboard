"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { OrganizationProvider } from "./OrganizationContext";
import { OrganizationHeader } from "./components/OrganizationHeader";
import { OrganizationTable } from "./components/OrganizationTable";
import { OrganizationModals } from "./components/OrganizationModals";

export default function OrganizationsPage() {
  return (
    <OrganizationProvider>
      <DashboardLayout>
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Header & New Button */}
          <OrganizationHeader />

          {/* Table */}
          <OrganizationTable />

          {/* Modals */}
          <OrganizationModals />
        </div>
      </DashboardLayout>
    </OrganizationProvider>
  );
}
