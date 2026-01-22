"use client";

import React from "react";
import { Plus, Building2 } from "lucide-react";
import { useOrganization } from "../OrganizationContext";

export function OrganizationHeader() {
    const { setIsAddModalOpen } = useOrganization();

    return (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
                    <Building2 className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
                        Organization Management
                    </h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Manage your fleet organizations and their status
                    </p>
                </div>
            </div>
            <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto"
            >
                <Plus className="h-4 w-4" />
                New Organization
            </button>
        </div>
    );
}
