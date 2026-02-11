"use client";

import React from "react";
import { Calendar } from "lucide-react";

export function ScheduleFilters() {
    return (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
                    <Calendar className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
                        Cleaning Schedules
                    </h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Manage and monitor cleaning schedules
                    </p>
                </div>
            </div>
        </div>
    );
}
